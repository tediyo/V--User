import {
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Image,
  Animated,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {commonStyles} from '../../../../styles/commonStyle';
import {external} from '../../../../styles/externalStyle';
import {savedLocationData} from '../../../../data/savedLocation/index';
import {
  BackArrow,
  Delete,
  Edit,
  SaveLocationIcon,
} from '../../../../utils/icons';
import {styles} from './style';
import VerticalLine from '../../../../commonComponent/verticalLine/index';
import LineContainer from '../../../../commonComponent/lineContainer/index';
import LocationDetails from '../../../../commonComponent/locationDetails/index';
import Header from '../../../../commonComponent/header/index';
import {useValues} from '../../../../../App';
import color from '../../../../themes/appColors';
import {
  fontWeights,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import Images from '../../../../utils/images';
import {getData, storeData} from '../../../../utils/asyncStorage';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../navigation/types';
import Geolocation from '@react-native-community/geolocation';
import SaveLocationModal from '../../../../components/saveLocationModal';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import EditLocationModal from '../../../../components/editLocationModal';
import {useGoogleApiKey} from '../../../../utils/GoogleApiKeyContext';

type SavedLocationType = {
  locationAddress: string;
  locationName: string;
};
type SavedLocationNavigationProps =
  NativeStackNavigationProp<RootStackParamList>;

const SavedLocation: React.FC = () => {
  const {navigate} = useNavigation<SavedLocationNavigationProps>();
  const {
    bgFullStyle,
    linearColorStyle,
    textColorStyle,
    viewRTLStyle,
    textRTLStyle,
  } = useValues();

  const [savedLocations, setSavedLocations] = useState<
    Array<SavedLocationType | null>
  >([]);
  const [pickUpLocation, setPickUpLocation] = useState<any>();
  const [showModal, setShowModal] = useState(false);
  const [locationName, setLocationName] = useState<any>();
  const [locationAddress, setLocationAddress] = useState<any>();
  const [showModalEdit, setShowModalEdit] = useState(false);
  const [editableLocationAddress, SetEditableLocationAddress] = useState<any>();
  const [editableLocationName, setEditableLocationName] = useState<any>();
  const [locationAddressMap, setLocationAddressMap] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const translateX = useRef(new Animated.Value(0)).current;
  const {googleApiKey} = useGoogleApiKey();

  const reverseGeocode = async (latitude: number, longitude: number) => {
    const apiKey = googleApiKey;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }

    return `Lat: ${latitude}, Lon: ${longitude}`;
  };

  useEffect(() => {
    // Define the animation sequence (swipe left then right)
    Animated.sequence([
      Animated.timing(translateX, {
        toValue: 100, // Simulate a swipe to the right (adjust this value based on your design)
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: -100, // Simulate a swipe to the left
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: 0, // Return to the initial position
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [translateX]);

  const deleteItem = async (item: any) => {
    try {
      const savedLocationsAsync: any = await getData('savedLocations');
      const savedLocationJson: any = await JSON.parse(savedLocationsAsync);
      const newLocations: any = [];

      for (let i = 0; i < savedLocationJson.length; i++) {
        if (item.locationAddress == savedLocationJson[i].locationAddress) {
          continue;
        }

        newLocations.push(savedLocationJson[i]);
      }
      await storeData('savedLocations', JSON.stringify(newLocations));
      setSavedLocations(newLocations);

      //console.log('Successfully deleted location');
    } catch (error) {
      console.error('Error deleting saved location: ', error);
    }
  };

  const renderRightActions = (item: any) => {
    const opacity = translateX.interpolate({
      inputRange: [-100, 100],
      outputRange: [1, 1],
    });
    return (
      <Animated.View style={{flexDirection: 'row', opacity}}>
        <TouchableOpacity
          onPress={() => deleteItem(item)}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: windowWidth(100),
            height: '70%',
            backgroundColor: color.red,
            marginTop: windowHeight(20),
            borderRadius: windowHeight(20),
          }}>
          <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const EditItem = async (item: any) => {
    try {
      SetEditableLocationAddress(item.locationAddress);
      setEditableLocationName(item.locationName);
      setShowModalEdit(true);
      //console.log('Item: ', item);
      //console.log('EditableAddress: ', editableLocationAddress);
      //console.log('Editable name: ', editableLocationName);
    } catch (error) {
      console.error('Error editing locaiton detail: ', error);
    }
  };

  const renderLeftActions = (item: any) => {
    return (
      <TouchableOpacity
        onPress={() => EditItem(item)}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          width: windowWidth(100),
          height: '70%',
          backgroundColor: color.greenColor,
          marginTop: windowHeight(20),
          borderRadius: windowHeight(20),
        }}>
        <Text style={{color: color.whiteColor, fontWeight: 'bold'}}>Edit</Text>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    // fetch saved locations from the database for the user;

    const fetchSavedLocations = async () => {
      const locations: string | undefined = await getData('savedLocations');
      let locationJson = [];
      let savedLocationArray: Array<SavedLocationType> = [];
      if (locations) {
        locationJson = await JSON.parse(locations);
        setSavedLocations(locationJson);
      }
    };
    fetchSavedLocations();
  }, [showModal, showModalEdit]);

  useEffect(() => {
    getCurrentLocation();
  }, [pickUpLocation]);

  const handleLocationNameChange = (input: any) => {
    setLocationName(input);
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

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(async position => {
      const {latitude, longitude} = position.coords;
      const address = await getAddressFromCoordinates(latitude, longitude);
      setPickUpLocation(address);
    });
  };

  const handlePressLocation = async (location: any) => {
    navigate('CarPick', {
      pickupLocation: pickUpLocation,
      stops: [],
      dropoffLocation: location?.locationAddress,
    });
  };

  const handleLocationAddressSelectFromMap = (region: any) => {
    setLocationAddressMap(region);
  };

  //console.log('Rendering.............. saved location page');

  const renderItem = ({item}: any) => {
    return (
      <Animated.View style={{transform: [{translateX}]}}>
        <Swipeable
          renderRightActions={() => renderRightActions(item)}
          renderLeftActions={() => renderLeftActions(item)}
          overshootRight={true}
          overshootLeft={true}>
          <TouchableOpacity
            onPress={() => {
              handlePressLocation(item);
            }}
            activeOpacity={0.9}
            style={{
              marginTop: windowHeight(16),
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: color.lightRed,
              borderRadius: windowHeight(10),
              height: windowHeight(55),
              paddingHorizontal: windowWidth(14),
              elevation: 4,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: windowWidth(16),
              }}>
              <Image
                source={Images.savedLocation}
                style={{height: windowHeight(33), width: windowWidth(26)}}
              />
              <Text
                style={{color: color.whiteColor, fontSize: windowHeight(20)}}>
                {item.locationName}
              </Text>
            </View>
            <View>
              <TouchableOpacity
                onPress={() => {
                  handlePressLocation(item);
                }}>
                <BackArrow
                  colors={color.whiteColor}
                  height={windowWidth(25)}
                  width={windowWidth(25)}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Swipeable>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, {backgroundColor: bgFullStyle}]}>
      <Header
        value={'Saved location'}
        borderRadius={windowHeight(35)}
        borderColor={color.lightRed}
        paddingBottom={windowHeight(5)}
        container={
          <View style={{position: 'relative', height: '100%'}}>
            <View style={{height: '80%'}}>
              <View style={{paddingBottom: windowHeight(20)}}>
                <FlatList
                  data={savedLocations}
                  showsVerticalScrollIndicator={false}
                  renderItem={renderItem}
                  contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: windowHeight(30),
                  }}
                  style={{
                    marginHorizontal: windowWidth(22),
                    marginTop: windowHeight(25),
                  }}
                />
              </View>
            </View>

            <View
              style={{
                position: 'absolute',
                width: '100%',
                alignSelf: 'center',
                bottom: windowHeight(130),
              }}>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setShowModal(true);
                  }}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    minWidth: windowWidth(200),
                    backgroundColor: color.lightRed,
                    paddingHorizontal: windowWidth(20),
                    paddingVertical: windowHeight(10),
                    borderRadius: windowHeight(35),
                  }}>
                  <Text
                    style={{
                      fontSize: windowHeight(22),
                      color: color.whiteColor,
                    }}>
                    Add Location
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        }
      />

      <SaveLocationModal
        showModal={showModal}
        onPress={() => {
          setShowModal(false);
        }}
        onChangeTextName={handleLocationNameChange}
        nameValue={locationName}
        locationValue={locationAddress}
        locationEditEnable={true}
        onPressSave={() => {}}
        showAlert={false}
        hideAlert={() => {}}
        handleLocationSelect={handleLocationAddressSelectFromMap}
      />
      <EditLocationModal
        showModal={showModalEdit}
        onPressCancel={() => {
          setShowModalEdit(false);
        }}
        locationAddressProp={editableLocationAddress}
        locationNameProp={editableLocationName}
      />
    </View>
  );
};

export default SavedLocation;
