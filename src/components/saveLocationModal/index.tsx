import {
  Text,
  View,
  Modal,
  Pressable,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SaveLocationModalProps} from './type';
import {styles} from './style';
import color from '../../themes/appColors';
import Images from '../../utils/images';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {external} from '../../styles/externalStyle';
import MapView from 'react-native-maps';
import darkMapStyle from '../../screens/darkMapStyle';
import lightMapStyle from '../../screens/darkMapStyle/ligthMapStyle';
import {useValues} from '../../../App';
import Button from '../../commonComponent/button';
import AlertModal from '../alertModal';
import axios from 'axios';
import {PickLocation} from '../../utils/icons';
import {getData, storeData} from '../../utils/asyncStorage';
import fonts from '../../themes/appFonts';
import {useGoogleApiKey} from '../../utils/GoogleApiKeyContext';

const SaveLocationModal: React.FC<SaveLocationModalProps> = ({
  showModal,
  onPress,
  onPressSave,
  onChangeTextName,
  nameValue,
  locationValue,
  locationEditEnable,
  showAlert,
  hideAlert,
}) => {
  const [showMap, setShowMap] = useState(false);
  const {isDark} = useValues();
  const mapCustomStyle = isDark ? darkMapStyle : lightMapStyle;
  const [mapSelection, setMapSelection] = useState<any>();
  const [locationAddress, setLocationAddress] = useState<any>();
  const [locationName, setLocationName] = useState<any>();
  const [suggestion, setSuggestion] = useState<any>([]);
  const [dropDownVisible, setDropDownVisible] = useState(false);
  const [showErrorAlert, setShowErroAlert] = useState(false);
  const [alreadyExistAlert, setAlreadyExistAlert] = useState(false);
  const [savedLocationAlert, setSavedLocationAlert] = useState(false);
  const {googleApiKey} = useGoogleApiKey();

  const reverseGeocode = async (latitude: number, longitude: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }

    return `Lat: ${latitude}, Lon: ${longitude}`;
  };

  const handleMapSelect = async () => {
    try {
      const response = await reverseGeocode(
        mapSelection.latitude,
        mapSelection.longitude,
      );
      setLocationAddress(response);
      setMapSelection(null);
      setShowMap(false);
    } catch (error) {
      console.error("Error fetching location name: ",error)
    }
  };
  const handleChangeLocationName = (input: any) => {
    setLocationName(input);
  };

  const handleSave = async () => {
    if (!locationAddress || !locationName) {
      setShowErroAlert(true);
      return;
    }
    try {
      const savedLocationsAsync: any = await getData('savedLocations');
      let savedLocationJson: any = [];
      if (savedLocationsAsync) {
        savedLocationJson = await JSON.parse(savedLocationsAsync);
      }
      let alreadySavedLocation = false;
      for (let i = 0; i < savedLocationJson.length; i++) {
        if (locationAddress == savedLocationJson[i].locationAddress) {
          alreadySavedLocation = true;
          break;
        }
      }
      if (alreadySavedLocation) {
        setAlreadyExistAlert(true);
        return;
      }
      const savedLocation = {
        locationAddress: locationAddress,
        locationName: locationName,
      };

      savedLocationJson.push(savedLocation);
      await storeData('savedLocations', JSON.stringify(savedLocationJson));
      setSavedLocationAlert(true);
    } catch (error) {
      console.error('Failed to save location: ', error);
    }
  };

  const handleChangeLocationAddress = async (input: any) => {
    await fetchPlaces(input);
  };

  const fetchPlaces = async (input: any) => {
    setLocationAddress(input);
    if (input.length < 3) {
      setSuggestion([]);
      setDropDownVisible(false);
      return;
    }

    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json`,
        {
          params: {
            input,
            key: googleApiKey,
            location: '9.03,38.74', // Optional: center around a specific location
            radius: 20000, // Optional: define the search radius
          },
        },
      );
      setSuggestion(response.data.predictions);
      setDropDownVisible(true);
    } catch (error) {
      console.error('Error fetching locations: ', error);
    }
  };

  const handlePlaceSelectDropDown = (item: any) => {
    setLocationAddress(item.description);
    setSuggestion([]);
    setDropDownVisible(false);
  };

  return (
    <Modal visible={showModal} style={[styles.modal]} animationType="slide">
      <Pressable style={[styles.mainContainer]}>
        <View style={[styles.outerContainer]}>
          <Text style={[styles.titleText]}>Location</Text>
          <View style={{position: 'relative'}}>
            <View style={{position: 'relative'}}>
              <TextInput
                placeholder="Add Location"
                style={[
                  styles.textInputStyle,
                  {
                    paddingRight: locationEditEnable
                      ? windowWidth(60)
                      : windowWidth(15),
                  },
                ]}
                placeholderTextColor={color.blackColor}
                onChangeText={handleChangeLocationAddress}
                value={locationEditEnable ? locationAddress : locationValue}
                editable={locationEditEnable}
                textAlign="left"
              />
              {dropDownVisible && suggestion.length > 0 && (
                <View
                  style={{zIndex: 100, width: '100%', backgroundColor: 'blue'}}>
                  <FlatList
                    style={{position: 'absolute'}}
                    data={suggestion}
                    keyExtractor={item => item?.place_id}
                    renderItem={({item}) => (
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'flex-start',
                          alignItems: 'center',
                          gap: windowWidth(10),
                          backgroundColor: 'white',
                          width: '100%',
                          paddingHorizontal: 2,
                          borderBottomColor: color.blackColor,
                          borderWidth: 1,
                        }}
                        onPress={() => {
                          handlePlaceSelectDropDown(item);
                        }}>
                        <View>
                          <PickLocation colors={color.lightRed} />
                        </View>
                        <Text
                          style={{
                            color: color.blackColor,
                            fontSize: windowHeight(20),
                            fontFamily: fonts.regular,
                          }}>
                          {item.description}
                        </Text>
                      </TouchableOpacity>
                    )}
                    CellRendererComponent={({children}) => (
                      <View style={{zIndex: 100}}>{children}</View>
                    )}
                  />
                </View>
              )}
            </View>

            {locationEditEnable && (
              <TouchableOpacity
                style={[styles.mapPickerContainer]}
                onPress={() => {
                  setShowMap(true);
                }}>
                <Image
                  source={Images.mapPicker}
                  style={{width: 40, height: 40}}
                />
              </TouchableOpacity>
            )}
          </View>

          <Text style={[styles.titleText]}>Name</Text>
          <View style={{position: 'relative'}}>
            <TextInput
              placeholder="Location Name"
              style={[styles.textInputStyle]}
              placeholderTextColor={color.blackColor}
              onChangeText={
                locationEditEnable ? handleChangeLocationName : onChangeTextName
              }
              value={nameValue}
            />
          </View>
          <View style={[styles.buttonContainer]}>
            <TouchableOpacity
              style={[styles.buttonInnerContainer]}
              onPress={locationEditEnable ? handleSave : onPressSave}>
              <Text style={[styles.saveText]}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cancelContainer]}
              onPress={onPress}>
              {/* <Text style={{fontSize:windowHeight(20),color:color.lightRed}}>Cancel</Text> */}
              <Image style={[{height: 25, width: 27}]} source={Images.cancel} />
            </TouchableOpacity>
          </View>
        </View>
      </Pressable>

      <Modal visible={showMap} animationType="slide">
        <View style={{flex: 1}}>
          <View style={{flex: 1}}>
            <MapView
              style={{flex: 1}}
              initialRegion={{
                latitude: 9.03,
                longitude: 38.74,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
              onRegionChangeComplete={region => {
                setMapSelection(region);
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
              <Image
                source={Images.picker}
                style={{width: 50, height: 50}}
                resizeMode="contain"
              />
            </View>
          </View>

          <View
            style={[
              external.fd_row,
              external.js_space,
              external.ai_center,
              {
                height: windowHeight(70),
                borderWidth: 1,
                borderRadius: 3,
                borderBottomColor: color.whiteColor,
                borderRightColor: color.whiteColor,
                borderLeftColor: color.whiteColor,
                marginHorizontal: windowWidth(5),
                paddingHorizontal: windowWidth(10),
              },
            ]}>
            <Button
              width={windowWidth(160)}
              height={windowHeight(50)}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title="Confirm"
              onPress={handleMapSelect}
            />
            <Button
              backgroundColor={color.red}
              textColor={color.whiteColor}
              width={windowWidth(160)}
              height={windowHeight(50)}
              title="Close"
              onPress={() => {
                setShowMap(false);
              }}
            />
          </View>
        </View>
      </Modal>

      <AlertModal
        showModal={locationEditEnable ? showErrorAlert : showAlert}
        alertMessage={
          locationEditEnable
            ? 'Please fill all input fields'
            : 'Please fill the location Name.'
        }
        onPressOk={
          locationEditEnable
            ? () => {
                setShowErroAlert(false);
              }
            : hideAlert
        }
        header="Information"
      />
      <AlertModal
        showModal={alreadyExistAlert}
        alertMessage="This location is already saved."
        onPressOk={() => {
          setAlreadyExistAlert(false);
        }}
        header="Information"
      />
      <AlertModal
        showModal={savedLocationAlert}
        alertMessage="The location is saved!"
        onPressOk={() => {
          setSavedLocationAlert(false);
          setLocationAddress(null);
          if (onPress) {
            onPress();
          }
        }}
      />
    </Modal>
  );
};

export default SaveLocationModal;
