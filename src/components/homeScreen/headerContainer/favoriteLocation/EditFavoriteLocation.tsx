import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Animated,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useValues} from '../../../../../App';
import {external} from '../../../../styles/externalStyle';
import {styles} from './style';
import Button from '../../../../commonComponent/button';
import color from '../../../../themes/appColors';
import MapView from 'react-native-maps';
import LoadingModal from '../../../loadingModal';
import Dropdownfav from './dropdownfav';
import axios from 'axios';
import darkMapStyle from '../../../../screens/darkMapStyle';
import lightMapStyle from '../../../../screens/darkMapStyle/ligthMapStyle';
import Images from '../../../../utils/images';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import Header from '../../../../commonComponent/header';
import fonts from '../../../../themes/appFonts';
import VerticalLine from '../../../../commonComponent/verticalLine';
import AlertModal from '../../../alertModal';
import {useGoogleApiKey} from '../../../../utils/GoogleApiKeyContext';
import FloatingLabelInput from '../../../../screens/locationDrop/TextInput';
import CircleButton from '../../../../commonComponent/circleButton';

const EditFavoriteLocation: React.FC = () => {
  const {viewRTLStyle, isDark} = useValues();
  const [homeLocation, setHomeLocation] = useState<string>('');
  const [officeLocation, setOfficeLocation] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const markerScale = useRef(new Animated.Value(1)).current;
  const [isMapMoving, setIsMapMoving] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');

  const [selectedPosition, setSelectedPosition] = useState({
    latitude: 9.03,
    longitude: 38.74,
  });
  const [showLoading, setShowLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<{
    [key: number]: Array<{place_id: string; description: string}>;
  }>({});

  const mapCustomStyle = isDark ? darkMapStyle : undefined;
  const {googleApiKey} = useGoogleApiKey();

  useEffect(() => {
    fetchSavedLocations();
  }, []);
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

  const fetchSavedLocations = async () => {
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

  const handleDeleteLocation = async (category: string) => {
    try {
      const savedLocations = await AsyncStorage.getItem('storedLocations');
      if (savedLocations) {
        const locationsArray = JSON.parse(savedLocations).filter(
          (item: any) => item.category !== category,
        );
        await AsyncStorage.setItem(
          'storedLocations',
          JSON.stringify(locationsArray),
        );
        category === 'Home' ? setHomeLocation('') : setOfficeLocation('');
        setAlertHeader('Success');
        setAlertMessage(`${selectedCategory} location deleted successfully`);
        setShowAlert(true);
      }
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  const handleEditLocation = (category: string) => {
    setSelectedCategory(category);
    setShowMapModal(true);
  };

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
  const truncateText = (text: string, maxLength: number) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength);
    }
    return text;
  };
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

      let updatedLocations = locationsArray.map((item: any) => {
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

      if (selectedCategory === 'Home') {
        setHomeLocation(address);
      } else if (selectedCategory === 'Office') {
        setOfficeLocation(address);
      }

      setShowMapModal(false);
    } catch (error) {
      console.error('Error saving location:', error);
    } finally {
      setShowLoading(false);
    }
  };

  const getAddressFromCoordinates = async (location: any) => {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${location.latitude},${location.longitude}&key=${googleApiKey}`,
    );
    return response.data.results[0]?.formatted_address || 'Unknown Location';
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.containerE}>
        <Header
          value={' My Locations'}
          borderRadius={windowHeight(35)}
          borderColor={color.lightRed}
          paddingBottom={windowHeight(5)}
          container={
            <>
              <View style={styles.locationItem}>
                <Image
                  source={Images.HomeIcon}
                  style={{height: windowHeight(33), width: windowWidth(33)}}
                />
                <Text
                  style={[
                    {
                      color: color.whiteColor,
                      fontFamily: fonts.extraBold,
                      fontSize: fontSizes.FONT19,
                      fontWeight: '600',
                    },
                  ]}>
                  Home:{' '}
                  <Text style={[{fontSize: fontSizes.FONT16}]}>
                    {truncateText(homeLocation, 16) || 'Not Set'}
                  </Text>
                </Text>
                <TouchableOpacity onPress={() => handleEditLocation('Home')}>
                  <Image
                    source={Images.Edit}
                    style={{height: windowHeight(33), width: windowWidth(26)}}
                  />
                </TouchableOpacity>
                <VerticalLine dynamicHeight={25} color={color.whiteColor} />
                <TouchableOpacity onPress={() => handleDeleteLocation('Home')}>
                  <Image
                    source={Images.Delete}
                    style={{height: windowHeight(33), width: windowWidth(26)}}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.locationItem}>
                <Image
                  source={Images.OfficeIcon}
                  style={{height: windowHeight(33), width: windowWidth(33)}}
                />

                <Text
                  style={[
                    {
                      color: color.whiteColor,
                      fontFamily: fonts.extraBold,
                      fontSize: fontSizes.FONT19,
                      fontWeight: '600',
                    },
                  ]}>
                  Office:{' '}
                  <Text style={[{fontSize: fontSizes.FONT16}]}>
                    {truncateText(officeLocation, 16) || 'Not Set'}
                  </Text>
                </Text>
                <TouchableOpacity onPress={() => handleEditLocation('Office')}>
                  <Image
                    source={Images.Edit}
                    style={{height: windowHeight(33), width: windowWidth(26)}}
                  />
                </TouchableOpacity>
                <VerticalLine dynamicHeight={25} color={color.whiteColor} />
                <TouchableOpacity
                  onPress={() => handleDeleteLocation('Office')}>
                  <Image
                    source={Images.Delete}
                    style={{height: windowHeight(33), width: windowWidth(26)}}
                  />
                </TouchableOpacity>
              </View>
            </>
          }
        />
      </View>

      <Modal visible={showMapModal} animationType="slide">
        <View style={{flex: 1}}>
          <View style={{flex: 1}}>
            <CircleButton
              onPress={() => setShowMapModal(false)}
              imageSource={Images.BackIcon}
              size={50} // Adjust size as needed
              imageSize={30}
              style={{
                marginLeft: 10,
                marginTop: windowHeight(5),
                position: 'absolute',
                zIndex: 2,
              }}
            />
            <MapView
              style={{flex: 1, marginBottom: -130}}
              initialRegion={{
                latitude: 9.03,
                longitude: 38.74,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
              onRegionChange={() => setIsMapMoving(true)}
              onRegionChangeComplete={region => {
                setIsMapMoving(false);
                setSelectedPosition(region);
              }}
              customMapStyle={mapCustomStyle}
            />
            <View style={styles.container2}>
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
                  onSelect={item => {
                    selectedCategory === 'Home'
                      ? setHomeLocation(item.description)
                      : setOfficeLocation(item.description);
                    setIsDropdownVisible(false);
                  }}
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
                zIndex: 0,
              }}>
              <Animated.Image
                source={Images.picker}
                style={{
                  width: 50,
                  height: 50,
                  resizeMode: 'contain',
                  transform: [{scale: markerScale}],
                }}
              />
            </View>
          </View>

          <View
            style={[
              external.fd_row,
              external.js_center,
              external.ai_center,
              {
                height: 100,
                backgroundColor: color.Transparent,
                marginHorizontal: -5,
                paddingHorizontal: 25,
              },
            ]}>
            <Button
              width={300}
              height={42}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title="Confirm"
              onPress={handleMapSelect}
            />
            {/* <Button
              backgroundColor={color.red}
              textColor={color.whiteColor}
              width={160}
              height={50}
              title="Close"
              onPress={() => setShowMapModal(false)}
            /> */}
          </View>
        </View>
      </Modal>
      <AlertModal
        showModal={showAlert}
        onPressOk={() => setShowAlert(false)}
        alertMessage={alertMessage}
        header={alertHeader}
      />
      <LoadingModal
        showModal={showLoading}
        loadingMessage="Saving Location..."
      />
    </View>
  );
};

export default EditFavoriteLocation;
