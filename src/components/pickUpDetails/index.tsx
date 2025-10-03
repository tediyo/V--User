import React, {useEffect, useState} from 'react';
import {
  TextInput,
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import {external} from '../../styles/externalStyle';
import color from '../../themes/appColors';
import SolidLine from '../../commonComponent/solidLine';
import {Add, PickLocation, Gps, Back, PickUpLocation} from '../../utils/icons';
import VerticalLine from '../../commonComponent/verticalLine/index';
import {styles} from './styles';
import {PickUpDetailProps} from './types';
import {useValues} from '../../../App';
import {t} from 'i18next';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {Remove} from '../../assets/icons/Remove';
import fonts from '../../themes/appFonts';
import Button from '../../commonComponent/button';
import {Colors} from 'react-native/Libraries/NewAppScreen';

const API_KEY = 'AIzaSyAipwfWeDED2wRy1wlaxD8lC0douBeBFXA';

type PlacePrediction = {
  place_id: string;
  description: string;
};

const Dropdown = ({
  visible,
  data,
  onSelect,
  onClose,
  style,
}: {
  visible: boolean;
  data: PlacePrediction[];
  onSelect: (item: PlacePrediction) => void;
  onClose: () => void;
  style?: any;
}) => {
  if (!visible) return null;
  return (
    <View style={[dropdownStyles.dropdownContainer, style]}>
      {data.map(item => (
        <TouchableOpacity
          key={item.place_id}
          onPress={() => {
            onSelect(item);
            onClose();
          }}
          style={dropdownStyles.item}>
          <Text style={[{fontSize: fontSizes.FONT21, color: color.whiteColor}]}>
            <PickUpLocation /> {item.description}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const dropdownStyles = StyleSheet.create({
  dropdownContainer: {
    position: 'absolute',
    zIndex: 10,
    elevation: 5,
    backgroundColor: color.blackColor,
    borderWidth: 1,
    borderColor: color.red,
    maxHeight: 400,
    width: windowWidth(450),
    marginLeft: windowHeight(-30),
  },
  item: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: color.red,
    zIndex: 20,
  },
});

const PickUpDetails: React.FC<PickUpDetailProps> = ({
  bgColor,
  onLocationsSelected,
}) => {
  const {textColorStyle, isDark, textRTLStyle, viewRTLStyle, bgContainer} =
    useValues();

  const [pickupLocation, setPickupLocation] = useState<string>('');
  const [additionalInputs, setAdditionalInputs] = useState<string[]>(['']);
  const [searchResults, setSearchResults] = useState<{[key: number]: any[]}>(
    {},
  );
  const [isDropdownVisible, setIsDropdownVisible] = useState<{
    [key: number]: boolean;
  }>({});
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
              title: 'Location Permission',
              message: 'App needs access to your location.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            console.warn('Location permission denied');
          }
        } catch (err) {
          console.warn(err);
        }
      }
    };

    requestLocationPermission();
  }, []);

  useEffect(() => {
    const getCurrentLocation = () => {
      Geolocation.getCurrentPosition(
        async position => {
          const {latitude, longitude} = position.coords;
          try {
            const response = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`,
            );
            const data = await response.json();
            if (data.results.length > 0) {
              const address = data.results[0].formatted_address;
              setPickupLocation(address);
            }
          } catch (error) {
            console.error('Error fetching location:', error);
          }
        },
        error => {
          console.error('Error getting location:', error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    };

    getCurrentLocation();
  }, []);

  const handleAddInput = () => {
    if (additionalInputs.length < 3) {
      setAdditionalInputs([...additionalInputs, '']);
    }
  };

  const handleRemoveInput = (index: number) => {
    setAdditionalInputs(additionalInputs.filter((_, i) => i !== index));
    setSearchResults(prev => {
      const newResults = {...prev};
      delete newResults[index];
      return newResults;
    });
    setIsDropdownVisible(prev => {
      const newVisibility = {...prev};
      delete newVisibility[index];
      return newVisibility;
    });
  };

  const searchLocation = async (text: string, index: number) => {
    setCurrentIndex(index);
    if (text.length > 2) {
      setIsDropdownVisible(prev => ({...prev, [index]: true}));
      try {
        const response = await axios.post(
          `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${API_KEY}&input=${text}`,
        );
        setSearchResults({
          ...searchResults,
          [index]: response.data.predictions,
        });
      } catch (e: any) {
        console.error(e.response);
      }
    } else {
      setIsDropdownVisible(prev => ({...prev, [index]: false}));
    }
  };

  // Inside PickUpDetails Component
  const selectLocation = (description: string, index: number) => {
    if (index === -1) {
      setPickupLocation(description);
    } else {
      const updatedInputs = additionalInputs.map((input, i) =>
        i === index ? description : input,
      );
      setAdditionalInputs(updatedInputs);
      onLocationsSelected([pickupLocation, ...updatedInputs]);
    }
    setIsDropdownVisible(prev => ({...prev, [index]: false}));
  };

  // When a location is selected in the dropdown or manually input
  const handleInputChange = (text: string, index: number) => {
    if (index === -1) {
      setPickupLocation(text);
    } else {
      const updatedInputs = [...additionalInputs];
      updatedInputs[index] = text;
      setAdditionalInputs(updatedInputs);
    }
    onLocationsSelected([pickupLocation, ...additionalInputs]);
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: color.red},
        {borderColor: isDark ? color.darkBorder : color.blackColor},
        {flexDirection: viewRTLStyle},
        {position: 'relative'},
      ]}>
      <View style={[external.fd_column, external.mt_10]}>
        <PickLocation />
        {additionalInputs.map((input, index) => (
          <View>
            <View style={styles.icon2} />
            <View style={styles.stop}>
              <Text style={{color: color.red}}>{index + 1}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[{width: 300}]}>
        <TextInput
          style={[
            external.ph_20,
            {
              color: color.whiteColor,
              fontSize: fontSizes.FONT19,
              textAlign: textRTLStyle,
              borderRadius: 5,
            },
          ]}
          placeholderTextColor={color.whiteColor}
          placeholder={t('location.pickupLocation')}
          value={pickupLocation}
          onChangeText={text => {
            handleInputChange(text, -1);
            searchLocation(text, -1);
          }}
        />
        <View style={[external.mh_20]}>
          <SolidLine
            marginVertical={1}
            width={'260%'}
            color={isDark ? color.darkBorder : color.blackColor}
          />
        </View>
        {isDropdownVisible[-1] && (
          <Dropdown
            visible={isDropdownVisible[-1]}
            data={searchResults[-1] || []}
            onSelect={item => selectLocation(item.description, -1)}
            onClose={() =>
              setIsDropdownVisible(prev => ({...prev, [-1]: false}))
            }
            style={{top: windowHeight(56), left: 0}}
          />
        )}
        {additionalInputs.map((input, index) => (
          <View key={index}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TextInput
                style={[
                  external.ph_20,
                  {
                    width: windowWidth(360),
                    color: color.whiteColor,
                    textAlign: textRTLStyle,
                    fontSize: fontSizes.FONT19,
                    marginTop: windowHeight(5),
                  },
                ]}
                placeholderTextColor={color.whiteColor}
                placeholder={t('location.enterDestination')}
                value={input}
                onChangeText={text => {
                  handleInputChange(text, index);
                  searchLocation(text, index);
                }}
              />
              {index === additionalInputs.length - 1 && (
                <>
                  {/* <VerticalLine dynamicHeight={'47%'} />
                  <View style={[{marginLeft: -10}]}></View> */}

                  <TouchableOpacity
                    onPress={handleAddInput}
                    style={styles.addIcon}>
                    <Add
                      colors={isDark ? color.whiteColor : color.whiteColor}
                    />
                  </TouchableOpacity>
                </>
              )}
              {additionalInputs.length > 1 && (
                <View style={[{marginLeft: -6}]}>
                  <Button
                    title="-"
                    borderColor="transparent"
                    textColor={isDark ? color.whiteColor : color.whiteColor}
                    backgroundColor="transparent"
                    onPress={() => handleRemoveInput(index)}
                    width={15}
                  />
                </View>
              )}
            </View>
            {isDropdownVisible[index] && (
              <Dropdown
                visible={isDropdownVisible[index]}
                data={searchResults[index] || []}
                onSelect={item => selectLocation(item.description, index)}
                onClose={() =>
                  setIsDropdownVisible(prev => ({...prev, [index]: false}))
                }
                style={{top: windowHeight(56), left: 0}}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default PickUpDetails;
