import {
  Text,
  View,
  TouchableOpacity,
  Modal,
  Animated,
  TextInput,
  Image,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {external} from '../../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import {commonStyles} from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import {styles} from './style';
import {useValues} from '../../../../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../navigation/types';
import LoadingModal from '../../../loadingModal';
import MapView from 'react-native-maps';
import Images from '../../../../utils/images';
import Button from '../../../../commonComponent/button';
import axios from 'axios';
import darkMapStyle from '../../../../screens/darkMapStyle';
import lightMapStyle from '../../../../screens/darkMapStyle/ligthMapStyle';

import Dropdownfav from './dropdownfav';
import {useGoogleApiKey} from '../../../../utils/GoogleApiKeyContext';
import FloatingLabelInput from '../../../../screens/locationDrop/TextInput';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import CircleButton from '../../../../commonComponent/circleButton';
import Ionicons from 'react-native-vector-icons/Ionicons';

type AddNewLocationManualNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

interface FavoriteLocationProps {
  onSelect: (locationInfo: {category: string; location: string}) => void;
}

const FavoriteLocation: React.FC<FavoriteLocationProps> = ({onSelect}) => {
  const {viewRTLStyle, isDark,t} = useValues();

  const AnimatedIcon = Animated.createAnimatedComponent(FontAwesome5Icon);
  const {navigate} = useNavigation<AddNewLocationManualNavigationProp>();
  const [showLoading, setShowLoading] = useState(false);
  const [homeLocation, setHomeLocation] = useState<string>('');
  const [officeLocation, setOfficeLocation] = useState<string>('');
  const [showMapModal, setShowMapModal] = useState<boolean>(false);
  const markerScale = useRef(new Animated.Value(1)).current;
  const mapCustomStyle = isDark ? darkMapStyle : undefined;
  const [isMapMoving, setIsMapMoving] = useState(false);
  const [initial, setInitial] = useState({
    latitude: 9.03,
    longitude: 38.74,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [selectedPosition, setSelectedPosition] = useState<{
    latitude: number;
    longitude: number;
  }>({
    latitude: 9.03,
    longitude: 38.74,
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const {googleApiKey} = useGoogleApiKey();

  const [searchResults, setSearchResults] = useState<{
    [key: number]: Array<{place_id: string; description: string}>;
  }>({});
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const searchLocation = async (text: string) => {
    if (text.length > 2) {
      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${googleApiKey}&input=${text}&location=9.03,38.74&radius=20000`,
        );
        setSearchResults(response.data.predictions);
        setIsDropdownVisible(true);
      } catch (error) {
        console.error('Error fetching location:', error);
      }
    } else {
      setIsDropdownVisible(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);
  useEffect(() => {
    fetchLocations();
  }, []);

  const handleOpenMapModal = async (locationType: 'home' | 'office') => {
    setShowMapModal(true);
  };
  useEffect(() => {
    if (isMapMoving) {
      Animated.timing(markerScale, {
        toValue: 1.5,
        duration: 350,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(markerScale, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }).start();
    }
  }, [isMapMoving]);

  const handleMapSelect = async () => {
    setShowLoading(true);
    const selectedLocation = {
      latitude: selectedPosition.latitude,
      longitude: selectedPosition.longitude,
    };

    try {
      const address = await getAddressFromCoordinates(selectedLocation);

      const savedLocations = await AsyncStorage.getItem('storedLocations');
      const locationsArray = savedLocations ? JSON.parse(savedLocations) : [];

      const updatedLocations = locationsArray.map((item: any) => {
        if (item.category === selectedCategory) {
          return {category: selectedCategory, street: address};
        }
        return item;
      });

      if (
        !updatedLocations.some(
          (item: any) => item.category === selectedCategory,
        )
      ) {
        updatedLocations.push({category: selectedCategory, street: address});
      }

      await AsyncStorage.setItem(
        'storedLocations',
        JSON.stringify(updatedLocations),
      );

      onSelect({category: selectedCategory, location: address});
    } catch (error) {
      console.error('Error saving location:', error);
    } finally {
      setShowLoading(false);
      setShowMapModal(false);
    }
  };

  const getAddressFromCoordinates = async (location: any) => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${location.latitude},${location.longitude}&key=${googleApiKey}`,
    );
    const address =
      response.data.results[0]?.formatted_address || 'Unknown Location';
    return address;
  };

  const handleLocationSelect = async (category: string, location: string) => {
    await fetchLocations();

    if (category === 'Home' && homeLocation) {
      onSelect({category, location: homeLocation});
      return; // Do not open the modal
    } else if (category === 'Office' && officeLocation) {
      onSelect({category, location: officeLocation});
      return; // Do not open the modal
    }

    setSelectedCategory(category);
    setShowMapModal(true);

    // if (category === 'Home' && homeLocation) {
    //   onSelect({category, location: homeLocation});
    // } else if (category === 'Office' && officeLocation) {
    //   onSelect({category, location: officeLocation});
    // } else {
    //   setSelectedCategory(category);
    //   setShowMapModal(true);
    // }
  };

  const updateStoredLocation = async (category: string, location: string) => {
    const savedLocations = await AsyncStorage.getItem('storedLocations');
    const locationsArray = savedLocations ? JSON.parse(savedLocations) : [];

    const updatedLocations = locationsArray.filter(
      (item: any) => item.category !== category,
    );
    updatedLocations.push({category, street: location});

    return updatedLocations;
  };

  const handleSelectLocation = async (item: {
    place_id: string;
    description: string;
  }) => {
    const selectedLocation = item.description;
    const updatedLocations = await updateStoredLocation(
      selectedCategory,
      selectedLocation,
    );
    await AsyncStorage.setItem(
      'storedLocations',
      JSON.stringify(updatedLocations),
    );
    onSelect({category: selectedCategory, location: selectedLocation});
    setIsDropdownVisible(false);
    setShowMapModal(false);
  };

  const fetchLocations = async () => {
    try {
      const savedLocations = await AsyncStorage.getItem('storedLocations');

      if (savedLocations) {
        const parsedLocations = JSON.parse(savedLocations);

        const home = parsedLocations.find(
          (item: any) => item.category === 'Home',
        );
        const office = parsedLocations.find(
          (item: any) => item.category === 'Office',
        );

        setHomeLocation(home?.street || '');
        setOfficeLocation(office?.street || '');
      }
    } catch (error) {
      
    }
  };

  const handleInputChange = async (text: string) => {
    setShowLoading(true);

    selectedCategory === 'Home'
      ? setHomeLocation(text)
      : setOfficeLocation(text);

    searchLocation(text);

    try {
      const savedLocations = await AsyncStorage.getItem('storedLocations');
      const locationsArray = savedLocations ? JSON.parse(savedLocations) : [];

      let updatedLocations;
      if (selectedCategory === 'Home') {
        updatedLocations = locationsArray.map((item: any) => {
          if (item.category === 'Home') {
            return {category: 'Home', street: text};
          }
          return item;
        });

        if (!updatedLocations.some((item: any) => item.category === 'Home')) {
          updatedLocations.push({category: 'Home', street: text});
        }
      } else if (selectedCategory === 'Office') {
        updatedLocations = locationsArray.map((item: any) => {
          if (item.category === 'Office') {
            return {category: 'Office', street: text};
          }
          return item;
        });

        if (!updatedLocations.some((item: any) => item.category === 'Office')) {
          updatedLocations.push({category: 'Office', street: text});
        }
      }

      await AsyncStorage.setItem(
        'storedLocations',
        JSON.stringify(updatedLocations),
      );
    } catch (error) {
      console.error('Error saving location on input change:', error);
    } finally {
      setShowLoading(false);
    }
  };

  return (
    <View
      style={[
        external.fd_row,
        external.ai_center,
        external.mb_10,
        {
          flexDirection: viewRTLStyle,
          height: windowHeight(40),
        },
      ]}>
      <TouchableOpacity
        style={[
          styles.container,
          {
            backgroundColor: color.red,
            elevation: 8,
            zIndex: -10,
          },
        ]}
        onPress={() => handleLocationSelect('Home', homeLocation)}>
        <Text
          style={[
            commonStyles.mediumTextBlack,
            {
              color: isDark ? color.primaryGray : color.whiteColor,
              fontSize: fontSizes.FONT20,
              alignSelf: 'center',
            },
          ]}>
                    {t('home.home')}

        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.container,
          {
            backgroundColor: color.red,
            elevation: 8,
            zIndex: -10,
          },
        ]}
        onPress={() => handleLocationSelect('Office', officeLocation)}>
        <Text
          style={[
            commonStyles.mediumTextBlack,
            {
              color: isDark ? color.primaryGray : color.whiteColor,
              fontSize: fontSizes.FONT20,
              alignSelf: 'center',
            },
          ]}>
          
          {t('home.office')}
        </Text>
      </TouchableOpacity>
      <Modal visible={showMapModal} animationType="slide">
        <View style={{flex: 1}}>
          <View style={{flex: 1}}>
            <TouchableOpacity
              onPress={() => {
                setShowMapModal(false);
                setSelectedPosition({
                  latitude: 0,
                  longitude: 0,
                });
              }}
              style={{position: 'absolute', zIndex: 200, top: 5, right: 330}}>
              <CircleButton
                color={isDark ? color.darkGrey1 : color.whiteColor}
                onPress={() => {
                  setShowMapModal(false);
                  setSelectedPosition({
                    latitude: 0,
                    longitude: 0,
                  });
                }}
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
            </TouchableOpacity>
            <MapView
              style={{flex: 1, marginBottom: -130}}
              initialRegion={initial}
              onRegionChange={() => setIsMapMoving(true)}
              onRegionChangeComplete={region => {
                setIsMapMoving(false);
                setSelectedPosition(region);
              }}
              rotateEnabled={false}
              customMapStyle={mapCustomStyle}
            />

            <View
              style={[
                styles.container2,
                {
                  backgroundColor: isDark
                    ? color.darkPrimary
                    : color.whiteColor,
                },
              ]}>
              {/* <FloatingLabelInput
                style={styles.textInput}
                selectionColor={color.red}
                maxLength={30}
                label={
                  selectedCategory === 'Home'
                    ? 'Add Your Home Address'
                    : 'Add Your Work Address'
                }
                cursorColor={color.red}
                placeholderTextColor={color.blackColor}
                value={
                  selectedCategory === 'Home' ? homeLocation : officeLocation
                }
                onChangeText={text => {
                  // if (selectedCategory === 'Home') {
                  //   setHomeLocation(text);
                  // } else if (selectedCategory === 'Office') {
                  //   setOfficeLocation(text);
                  // }
                  handleInputChange(text);
                }}
                // onChangeText={searchLocation}
              /> */}
              <FloatingLabelInput
                style={styles.textInput}
                selectionColor={color.red}
                maxLength={30}
                label={
                  selectedCategory === 'Home'
                    ? 'Add Your Home Address'
                    : 'Add Your Work Address'
                }
                cursorColor={color.red}
                placeholderTextColor={color.blackColor}
                value={
                  selectedCategory === 'Home' ? homeLocation : officeLocation
                }
                onChangeText={text => {
                  searchLocation(text);
                  if (selectedCategory === 'Home') {
                    setHomeLocation(text);
                  } else if (selectedCategory === 'Office') {
                    setOfficeLocation(text);
                  }
                }}
              />

              {isDropdownVisible && (
                <Dropdownfav
                  visible={isDropdownVisible}
                  data={searchResults}
                  onSelect={handleSelectLocation}
                  onClose={() => setIsDropdownVisible(false)}
                />
              )}
            </View>

            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                marginLeft: -20,
                marginTop: -40,
              }}>
              <AnimatedIcon
                name="map-pin" // Replace with your desired icon
                size={50} // Icon size
                style={{
                  transform: [{scale: markerScale}], // Apply scaling animation
                  color: color.red, // Customize color as needed
                  zIndex: 10,
                }}
              />
              {/* <Animated.Image
                source={Images.picker}
                style={{
                  width: 50,
                  height: 50,
                  resizeMode: 'contain',
                  zIndex: 10,
                  transform: [{scale: markerScale}],
                }}
              /> */}
            </View>
          </View>

          <View
            style={[
              external.fd_row,
              external.js_center,
              external.ai_center,
              {
                height: windowHeight(100),
                backgroundColor: color.Transparent,
                marginHorizontal: windowWidth(-5),
                paddingHorizontal: windowWidth(25),
              },
            ]}>
            <Button
              width={windowWidth(362)}
              height={windowHeight(48)}
              fontSize={fontSizes.FONT16}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title={t('home.confirmLocation')}
              onPress={handleMapSelect}
            />
          </View>
        </View>
      </Modal>

      <LoadingModal
        showModal={showLoading}
        loadingMessage="saving Location...."
      />
    </View>
  );
};

export default FavoriteLocation;
