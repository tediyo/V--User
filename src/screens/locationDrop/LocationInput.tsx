import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Alert,
  Modal,
  SafeAreaView,
  TextInput,
  Image,
  Animated,
} from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import { Add, Back } from '../../utils/icons';
import { Remove } from '../../assets/icons/Remove';
import Button from '../../commonComponent/button';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';
import { external } from '../../styles/externalStyle';
import color from '../../themes/appColors';
import axios from 'axios';
import Dropdown from './Dropdown';
import { styles } from './styles';
import Images from '../../utils/images';
import darkMapStyle from '../darkMapStyle';
import lightMapStyle from '../darkMapStyle/ligthMapStyle';
import { useValues } from '../../../App';
import { useGoogleApiKey } from '../../utils/GoogleApiKeyContext';
import FloatingLabelInput from './TextInput';
import VerticalLine from '../../commonComponent/verticalLine';
import CircleButton from '../../commonComponent/circleButton';
import LoadingModal from '../../components/loadingModal';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface LocationInputProps {
  onLocationsUpdated: (
    pickupLocation: string,
    stopLocations: string[],
    dropOffLocation: string,
  ) => void;
  dropoffLocation: string;
  pickupLocation: string;
  addNewStop: boolean;
}

const LocationInput: React.FC<LocationInputProps> = ({
  onLocationsUpdated,
  dropoffLocation,
  pickupLocation,
  addNewStop,
}) => {
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const AnimatedIcon = Animated.createAnimatedComponent(FontAwesome5);

  const [loading, setLoading] = useState(false);
  const [pickup, setPickupLocation] = useState<string>('');
  const [inputValue, setInputValue] = useState(pickupLocation || '');
  const [dropOffLocation, setDropOffLocation] = useState<string>('');
  const [stopLocations, setStopLocations] = useState<string[]>([]);
  const [showMapModal, setShowMapModal] = useState<boolean>(false);
  const [initialRegion, setInitialRegion] = useState<any>();
  const { isDark,t } = useValues();
  const mapCustomStyle = isDark ? darkMapStyle : undefined;

  const markerScale = useRef(new Animated.Value(1)).current;
  const [isMapMoving, setIsMapMoving] = useState(false);

  const { googleApiKey } = useGoogleApiKey();

  useEffect(() => {
    if (isMapMoving) {
      Animated.timing(markerScale, {
        toValue: 1.5,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(markerScale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [isMapMoving]);

  const [selectedPosition, setSelectedPosition] = useState<{
    latitude: number;
    longitude: number;
  }>({
    latitude: 9.03,
    longitude: 38.74,
  });

  const [activeLocationType, setActiveLocationType] = useState<
    'pickup' | 'dropoff' | 'stop' | null
  >(null);
  const [searchResults, setSearchResults] = useState<{
    [key: number]: Array<{ place_id: string; description: string }>;
  }>({});
  const [isDropdownVisible, setIsDropdownVisible] = useState<{
    [key: number]: boolean;
  }>({});
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  useEffect(() => {
    if (pickupLocation) {
      if (!pickupLocation.includes('Lat') && !pickupLocation.includes('Lng')) {
        setPickupLocation(pickupLocation);
        setInputValue(pickupLocation);
      }

    }
  }, [pickupLocation]);

  useEffect(() => {
    if (dropoffLocation) {
      setDropOffLocation(dropoffLocation);
    }
  }, [dropoffLocation]);

  useEffect(() => {
    if (addNewStop && stopLocations.length < 2) {
      setStopLocations(prev => [...prev, '']);
    }
  }, [addNewStop]);

  const searchLocation = async (text: string, index: number) => {
    setCurrentIndex(index);
    if (text.length > 2) {
      setIsDropdownVisible(prev => ({ ...prev, [index]: true }));
      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${googleApiKey}&input=${text}&location=9.03,38.74&radius=20000`,
        );

        setSearchResults(prev => ({
          ...prev,
          [index]: response.data.predictions,
        }));
      } catch (e: any) {
        console.error(e.response);
      }
    } else {
      setIsDropdownVisible(prev => ({ ...prev, [index]: false }));
    }
  };

  const handleInputChange = (text: string, index: number) => {
    if (index === -1) {
      setPickupLocation(text);
      setInputValue(text);
      onLocationsUpdated(text, stopLocations, dropOffLocation);
    } else if (index === stopLocations.length) {
      setStopLocations(prevStops => [...prevStops, text]);
    } else if (index === -2) {
      setDropOffLocation(text);
      onLocationsUpdated(pickupLocation, stopLocations, text);
    } else {
      const updatedStops = [...stopLocations];
      updatedStops[index] = text;
      setStopLocations(updatedStops);
      onLocationsUpdated(pickupLocation, updatedStops, dropOffLocation);
    }

    searchLocation(text, index);
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength);
    }
    return text;
  };

  const handleSelectLocation = (
    item: { place_id: string; description: string },
    index: number,
  ) => {
    if (index === -1) {
      setPickupLocation(item.description);
      onLocationsUpdated(item.description, stopLocations, dropOffLocation);
    } else if (index === stopLocations.length) {
      const updatedStops = [...stopLocations, item.description];
      setStopLocations(updatedStops);
      onLocationsUpdated(pickupLocation, updatedStops, dropOffLocation);
    } else if (index === -2) {
      setDropOffLocation(item.description);
      onLocationsUpdated(pickupLocation, stopLocations, item.description);
    } else {
      const updatedStops = [...stopLocations];
      updatedStops[index] = item.description;
      setStopLocations(updatedStops);
      onLocationsUpdated(pickupLocation, updatedStops, dropOffLocation);
    }

    setIsDropdownVisible(prev => ({ ...prev, [index]: false }));
  };

  const handleAddStop = () => {
    if (stopLocations.length < 2) {
      setStopLocations([...stopLocations, '']);
    } else {
      Alert.alert('Limit Reached', 'You can only add up to 3 stops.');
    }
  };

  const handleRemoveStop = (index: number) => {
    const updatedStops = stopLocations.filter((_, i) => i !== index);
    setStopLocations(updatedStops);
    onLocationsUpdated(pickupLocation, updatedStops, dropOffLocation);
  };
  const [initial, setInitial] = useState({
    latitude: 9.03,
    longitude: 38.74,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    const updateInitialRegion = async () => {
      if (pickupLocation) {
        const coordinates = await getCoordinatesFromAddress(pickupLocation);
        setInitial({
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      } else {
        setInitial({
          latitude: 9.03,
          longitude: 38.74,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      }
    };

    updateInitialRegion();
  }, [pickupLocation]);

  const handleOpenMapModal = async (
    locationType: 'pickup' | 'dropoff' | 'stop',
    index?: number,
  ) => {
    let coordinates = { latitude: 9.03, longitude: 38.74 };

    if (locationType === 'pickup' && pickupLocation) {
      coordinates = await getCoordinatesFromAddress(pickupLocation);
    } else if (locationType === 'dropoff' && dropOffLocation) {
      coordinates = await getCoordinatesFromAddress(dropOffLocation);
    } else if (
      locationType === 'stop' &&
      index !== undefined &&
      stopLocations[index]
    ) {
      coordinates = await getCoordinatesFromAddress(stopLocations[index]);
    } else if (currentLocation) {
      coordinates = currentLocation;
    }

    setInitialRegion({
      ...coordinates,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });

    setActiveLocationType(locationType);
    setCurrentIndex(index !== undefined ? index : null);
    setShowMapModal(true);
  };

  const getCoordinatesFromAddress = async (address: string) => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${googleApiKey}`,
    );
    const location = response.data.results[0]?.geometry.location;
    return location
      ? { latitude: location.lat, longitude: location.lng }
      : { latitude: 9.03, longitude: 38.74 };
  };

  const handleMapSelect = async () => {
    if (selectedPosition !== null) {
      const address = await getAddressFromCoordinates(
        selectedPosition.latitude,
        selectedPosition.longitude,
      );

      if (activeLocationType === 'pickup') {
        setPickupLocation(address);
        onLocationsUpdated(address, stopLocations, dropOffLocation);
      } else if (activeLocationType === 'dropoff') {
        setDropOffLocation(address);
        onLocationsUpdated(pickupLocation, stopLocations, address);
      } else if (activeLocationType === 'stop' && currentIndex !== null) {
        setStopLocations(prevStops => {
          const updatedStops = prevStops.map((stop, i) =>
            i === currentIndex ? address : stop,
          );
          onLocationsUpdated(pickupLocation, updatedStops, dropOffLocation);
          return updatedStops;
        });
      }

      setShowMapModal(false);
    }
  };

  const getAddressFromCoordinates = async (
    latitude: number,
    longitude: number,
  ) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }
    return `Lat: ${latitude}, Lon: ${longitude}`;
  };

  return (
    <SafeAreaView
      style={{
        marginHorizontal: windowWidth(10),
        paddingBottom: windowHeight(-20),
        marginBottom: -22,
        borderRadius: 20,
        borderWidth: 1.3,
        borderRightColor: color.whiteColor,
        borderLeftColor: color.whiteColor,
        borderBottomColor: color.Transparent,
        borderTopColor: color.lightGray,
        backgroundColor: isDark ? color.bgDark : color.whiteColor,
        zIndex: -20,
      }}>
      <View style={{ position: 'relative' }}>
        <View
          style={[
            styles.dottedLine,
            {
              height:
                stopLocations.length === 2
                  ? windowHeight(165)
                  : stopLocations.length === 1
                    ? windowHeight(105)
                    : windowHeight(45),
              top: 45,
              bottom: 0,
            },
          ]}
        />
        <View style={styles.inputRow}>
          <FontAwesome6
            name="location-dot"
            size={20}
            style={[styles.icon, { left: 4 }]}
            color={color.red}
          />
          <FloatingLabelInput
            style={{...styles.textInput}}
            selectionColor={color.red}
            label={t('location.pickupLocation')}
            cursorColor={color.red}
            placeholderTextColor={color.blackColor}
            // value={truncateText(pickup, 30)}
            value={pickup}
            onChangeText={text => handleInputChange(text, -1)}
            // maxLength={30}
          />
        </View>
        {isDropdownVisible[-1] && (
          <Dropdown
            visible={isDropdownVisible[-1]}
            data={searchResults[-1] || []}
            onSelect={item => handleSelectLocation(item, -1)}
            onClose={() =>
              setIsDropdownVisible(prev => ({ ...prev, [-1]: false }))
            }
          />
        )}

        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => {
            handleOpenMapModal('pickup');
            // setActiveLocationType('pickup');
            // setShowMapModal(true);
            setLoading(true);
          }}>
          <FontAwesome6
            name="map-location-dot"
            size={20}
            style={{
              width: 32,
              height: 32,
              top: 20,
              left: windowWidth(10),
            }}
            color={color.lightgrey2}
          />
        </TouchableOpacity>

        {stopLocations.map((stop, index) => (
          <View style={[{ paddingLeft: windowWidth(35) }]} key={index}>
            <View style={{width:windowWidth(260)}}>
              <FloatingLabelInput
                style={[styles.textInput, { paddingLeft: -40 }]}
                label={`Stop Location ${index + 1}`}
                selectionColor={color.red}
                cursorColor={color.red}
                placeholderTextColor={color.blackColor}
                value={truncateText(stop, 27)}
                onChangeText={text => handleInputChange(text, index)}
                maxLength={27}
                width={windowWidth(260)}
              />
            </View>


            {isDropdownVisible[index] && (
              <Dropdown
                visible={isDropdownVisible[index]}
                data={searchResults[index] || []}
                onSelect={item => handleSelectLocation(item, index)}
                onClose={() =>
                  setIsDropdownVisible(prev => ({ ...prev, [index]: false }))
                }
              />
            )}

            <TouchableOpacity
              style={styles.locationButton}
              onPress={() => {
                setLoading(true);

                setActiveLocationType('stop');
                setCurrentIndex(index);
                setShowMapModal(true);
                setLoading(false);
              }}>
              <FontAwesome6
                name="map-location-dot"
                size={20}
                style={{
                  width: 32,
                  height: 32,
                  top: windowHeight(20),
                  right: windowWidth(35),
                }}
                color={color.lightgrey2}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => handleRemoveStop(index)}>
              <Remove color={isDark ? color.lightgrey2 : color.darkBorder} />
            </TouchableOpacity>
          </View>
        ))}

        <View style={[]}>
          <View style={styles.inputRow}>
            {/* <Image source={Images.gpsIcon} style={[styles.icon, {top: 10}]} /> */}
            <FontAwesome6
              name="location-crosshairs"
              size={20}
              color={color.realRed}
              style={[styles.icon, { top: 10 }]}
            />
            <FloatingLabelInput
              // style={[
              //   styles.textInput,
              //   stopLocations.length < 2 ? { width: windowWidth(320) } : {width:10},
              // ]}
            label={t('location.dropoffLocation')}
              cursorColor={color.red}
              selectionColor={color.red}
              placeholderTextColor={color.blackColor}
              value={truncateText(dropOffLocation, 27)}
              onChangeText={text => handleInputChange(text, -2)}
              maxLength={27}
              width={stopLocations?.length > 2 ? windowWidth(320) : windowWidth(270)}

            />
          </View>
          {isDropdownVisible[-2] && (
            <Dropdown
              visible={isDropdownVisible[-2]}
              data={searchResults[-2] || []}
              onSelect={item => handleSelectLocation(item, -2)}
              onClose={() =>
                setIsDropdownVisible(prev => ({ ...prev, [-2]: false }))
              }
            />
          )}
          <TouchableOpacity
            onPress={() => {
              setActiveLocationType('dropoff');
              setShowMapModal(true);
            }}>
            <FontAwesome6
              name="map-location-dot"
              size={20}
              style={{
                top: -35,
                left: windowWidth(310),
              }}
              color={color.lightgrey2}
            />
          </TouchableOpacity>
          {stopLocations.length < 2 && (
            <TouchableOpacity
              style={[
                external.as_center,
                external.js_center,
                external.ai_center,
                {
                  borderRadius: windowHeight(30),
                  padding: -10,
                  width: windowWidth(50),
                  height: windowHeight(45),
                  left: windowWidth(170),
                  bottom: windowHeight(75),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}
              onPress={handleAddStop}>
              <VerticalLine
                dynamicHeight={windowHeight(30)}
                color={color.lightgrey2}
              />
              <Add colors={color.lightgrey2} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Modal visible={showMapModal} animationType="slide">
        <View style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: isDark ? color.bgDark : color.whiteColor,
            }}>
            <CircleButton
              onPress={() => {
                setShowMapModal(false);
                setSelectedPosition({
                  latitude: 0,
                  longitude: 0,
                });
              }}
              color={isDark ? color.darkGrey1 : color.whiteColor}
              IconComponent={() => (
                <Ionicons
                  name="arrow-back"
                  size={30}
                  color={color.blackColor}
                />
              )}
              size={40} // Adjust size as needed
              style={{
                marginLeft: 20,
                paddingVertical: 8,
                backgroundColor: color.Transparent,
              }}
            />

            {/* MapView */}
            <MapView
              style={{ flex: 1, marginBottom: windowHeight(-140) }}
              initialRegion={initial}
              key={isDark ? 'dark-mode' : 'light-mode'}
              onRegionChange={() => setIsMapMoving(true)}
              onRegionChangeComplete={region => {
                setIsMapMoving(false);
                setSelectedPosition(region);
              }}
              rotateEnabled={false}
              customMapStyle={mapCustomStyle}
            />

            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                marginLeft: -20,
                marginTop: -40,
              }}>
              {/* <Animated.Image
                source={Images.picker}
                style={{
                  width: 50,
                  height: 50,
                  resizeMode: 'contain',
                  transform: [{scale: markerScale}], // Apply scaling animation
                }}
              /> */}
              <AnimatedIcon
                name="map-pin" // Replace with your desired icon
                size={50} // Icon size
                style={{
                  transform: [{ scale: markerScale }], // Apply scaling animation
                  color: color.red, // Customize color as needed
                }}
              />
            </View>
          </View>

          {/* Bottom Confirm/Close buttons */}
          <View
            style={[
              external.fd_row,
              external.js_center,
              external.ai_center,
              external.mb_20,
            ]}>
            <Button
              width={windowWidth(332)}
              height={windowHeight(48)}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title={t('confirm')}
              onPress={handleMapSelect}
              fontSize={fontSizes.FONT20}
            />

          </View>
        </View>
      </Modal>
      {/* <LoadingModal showModal={loading}/> */}
    </SafeAreaView>
  );
};

export default LocationInput;
