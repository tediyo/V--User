import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  BackHandler,
  Text,
  TouchableOpacity,
  Alert,
  Pressable,
  Image,
} from 'react-native';
import {
  RouteProp,
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import DropDownPicker from 'react-native-dropdown-picker';
import { commonStyles } from '../../../styles/commonStyle';
import TopCategory from '../../../components/homeScreen/topCategory/index';
import styles from './styles';
import { useValues } from '../../../../App';
import CommonModal from '../../../commonComponent/commonModel/index';
import Button from '../../../commonComponent/button/index';
import { external } from '../../../styles/externalStyle';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import Map from '../../../commonComponent/MapView';
import { Add, Calender, Car, History, Line } from '../../../utils/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CalenderDate from '../../../screens/dateTimeSchedule/index';
import { RootStackParamList } from '../../../navigation/types';
import api from '../../../api/axiosAPI';
import fonts from '../../../themes/appFonts';
import VerticalLine from '../../../commonComponent/verticalLine';
import Images from '../../../utils/images';
import { getData } from '../../../utils/asyncStorage';
import LineContainer from '../../../commonComponent/lineContainer';
import SolidLine from '../../../commonComponent/solidLine';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { car } from '../../../constant';
import { useGoogleApiKey } from '../../../utils/GoogleApiKeyContext';
import { Shadow } from 'react-native-shadow-2';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import LoadingModal from '../../../components/loadingModal';
import AlertModal from '../../../components/alertModal';
import { openDatabase, SQLiteDatabase } from 'react-native-sqlite-storage';
import { useWebSocket } from '../../../utils/webSocketContext';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface CategoryItem {
  id: number;
  title: string;
  estimate: number;
  distance: number;
  duration: number;
  currencyCode: string;
  seatCapacity: number;
}
interface CustomItem {
  label: string;
  value: string;
  icon?: () => JSX.Element;
}

const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };
  return date.toLocaleString('en-US', options).replace(',', '');
};
const db = openDatabase({ name: 'LocationsDB.db' });

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;
const CarPick: React.FC = () => {
  const { isDark, textRTLStyle } = useValues();

  const route = useRoute<RouteProp<RootStackParamList, 'CarPick'>>();
  const { pickupLocation, dropoffLocation, stops } = route.params || {};
  const isFocused = useIsFocused();
  const [selected, setSelected] = useState(false);
  const { navigate } = useNavigation<ProfileScreenProps>();
  // const [selectedTime, setSelectedTime] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(formatDate(new Date()));
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('Wallet');
  const { googleApiKey } = useGoogleApiKey();
  useEffect(() => {
    // id: index,
    // title: await getPlaceName(dropoffLoc?.latitude, dropoffLoc?.longitude),
    // subtitle: dropoffLoc?.description,
    // latitude: dropoffLoc?.latitude,
    // longitude: dropoffLoc?.longitude,

    db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS History (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT UNIQUE, subTitle TEXT, latitude REAL, longitude REAL)',
        [],
        () => console.log('Table created successfully'),
        error => console.log('Error creating table:', error.message),
      );
    });
  }, []);

  const [items, setItems] = useState<CustomItem[]>([
    {
      label: 'Wallet Birr',
      value: 'Wallet',
      icon: () => (
        <Image source={Images.WalletLogo} style={{ width: 35, height: 35 }} />
      ),
    },
    {
      label: 'Cash',
      value: 'Cash',
      icon: () => (
        <Image source={Images.cashLogo} style={{ width: 40, height: 40 }} />
      ),
    },
    // {
    //   label: 'QR Scan',
    //   value: 'QR Scan',
    //   icon: () => (
    //     <Image source={Images.QRLogo} style={{width: 38, height: 38}} />
    //   ),
    // },
  ]);
  useEffect(() => {
    const loadPaymentMethod = async () => {
      const savedMethod = await AsyncStorage.getItem('paymentMethod');
      if (savedMethod) {
        setValue(savedMethod);
      }
    };

    loadPaymentMethod();
  }, [CarPick]);

  const [calendarModalVisible, setCalendarModalVisible] = useState(false);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(
    null,
  );

  const handleDateSelect = (date: Date) => {
    const now = new Date();

    if (date < now) {
      date = now;
    }

    const formattedDate = formatDate(date);
    setSelectedTime(formattedDate);
    setCalendarModalVisible(false);
  };

  // console.log('date:', selectedTime);
  const fetchCoordinates = async (address: string) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json`,
        {
          params: {
            address: address,
            key: googleApiKey,
          },
        },
      );

      const location = response.data.results[0]?.geometry?.location;
      if (location) {
        const { lat: latitude, lng: longitude } = location;
        const locationInfo = {
          lat: latitude,
          lng: longitude,
          title: response.data.results[0]?.address_components[0]?.short_name,
          subTitle: response.data.results[0]?.formatted_address,
        };
        // return {latitude, longitude};
        return locationInfo;
      } else {
        console.error('No location data found for the given address.');
        return null;
      }
    } catch (error) {
      console.error('Error fetching coordinates:', error);
      return null;
    }
  };

  //   address: string,
  // ): Promise<{latitude: number; longitude: number} | null> => {
  //   try {
  //     const response = await axios.get(
  //       `https://nominatim.openstreetmap.org/search`,
  //       {
  //         params: {
  //           q: address,
  //           format: 'json',
  //           addressdetails: 1,
  //           limit: 1,
  //         },
  //       },
  //     );

  //     const location = response.data[0];

  //     if (location) {
  //       const latitude = parseFloat(location.lat);
  //       const longitude = parseFloat(location.lon);
  //       return {latitude, longitude};
  //     } else {
  //       console.error('No location data found for the given address.');
  //       return null;
  //     }
  //   } catch (error) {
  //     console.error('Error fetching coordinates:', error);
  //     return null;
  //   }
  // };
  const { setNoDriverFound, setEndTrip } = useWebSocket();

  const [showLoading, setShowLoading] = useState(true);
  const [locationError, setLocationError] = useState(false);
  const [alertMessage, setalertMessage] = useState(' ');
  const [alertType, setAlertType] = useState<
    'missingName' | 'locationError' | null
  >(null);

  useFocusEffect(
    useCallback(() => {
      setEndTrip();
      setNoDriverFound();
    }, []),
  );
  const handleSendData = async () => {
    try {
      const userDataString = await getData('user');
      const userData = userDataString ? JSON.parse(userDataString) : null;

      if (!userData || !userData.id || !userData.role) {
        setShowLoading(true);
        try {
          await AsyncStorage.clear();
          await new Promise(resolve => setTimeout(resolve, 500));
          GoogleSignin.signOut();
          navigate('SignIn');
        } catch (error) {
          console.error('Error logging out:', error);
        } finally {
          setShowLoading(false);

        }
        setShowLoading(false);
        console.error('Failed to retrieve user information.');
        // return;
      }

      if (!userData.name) {
        setLocationError(true);
        setalertMessage('Please complete your profile by adding your name.');
        setAlertType('missingName');
        return;
      }

      const userUUID = userData.id;
      const userType = userData.role;

      const pickupCoordinates = await fetchCoordinates(pickupLocation);
      const dropoffCoordinates = await fetchCoordinates(dropoffLocation);

      if (!pickupCoordinates || !dropoffCoordinates || !selectedCategory) {
        setLocationError(true);
        setalertMessage('connection error, please check your connection ');
        setAlertType('locationError');
        console.error(
          'Failed to fetch coordinates for pickup or dropoff location.',
        );
        return;
      }

      const stopLocations = await Promise.all(
        stops.map(async stop => {
          const stopCoordinates = await fetchCoordinates(stop);
          return stopCoordinates
            ? { ...stopCoordinates, description: stop }
            : null;
        }),
      );

      const validStopLocations = stopLocations.filter(Boolean);

      const data = {
        userUUID,
        userType,
        cashOption: value,
        distance,
        duration,
        selectedTime,
        dropoffLocation: {
          latitude: dropoffCoordinates.lat,
          longitude: dropoffCoordinates.lng,
          description: dropoffLocation,
        },
        pickupLocation: {
          latitude: pickupCoordinates.lat,
          longitude: pickupCoordinates.lng,
          description: pickupLocation,
        },
        selectedCategory: selectedCategory,
        stopLocations: validStopLocations,
      };

      navigate('FindingDriver', {
        dropOffLocation: dropoffLocation,
        pickUpLocation: pickupLocation,
        addStops: stops,
      });

      const response = await api.post('/api/v1/gateway/rideMatching', data);

      // Function to insert a new location
      const insertLocation = (title, subTitle, latitude, longitude) => {
        db.transaction(tx => {
          // Check the row count
          tx.executeSql(
            'SELECT COUNT(*) AS count FROM History',
            [],
            (tx, results) => {
              const rowCount = results.rows.item(0).count;
              if (rowCount >= 10) {
                // If there are 10 rows, delete the first (oldest) row
                tx.executeSql(
                  'DELETE FROM History WHERE id IN (SELECT id FROM History ORDER BY id ASC LIMIT 1)',
                  [],
                  () => {
                    // Now insert the new row
                    insertNewRow(tx, title, subTitle, latitude, longitude);
                  },
                  err => {
                    console.log('Error deleting the first row', err);
                  },
                );
              } else {
                // Insert the new row if count is less than 10
                insertNewRow(tx, title, subTitle, latitude, longitude);
              }
            },
            err => {
              console.log('Error getting row count', err);
            },
          );
        });
      };

      // Insert new row
      const insertNewRow = (tx, title, subTitle, latitude, longitude) => {
        tx.executeSql(
          'INSERT INTO History (title, subTitle, latitude, longitude) VALUES (?, ?, ?, ?)',
          [title, subTitle, latitude, longitude],
          err => console.log('Error inserting location', err),
        );
      };
      insertLocation(
        dropoffCoordinates.title,
        dropoffCoordinates.subTitle,
        dropoffCoordinates.lat,
        dropoffCoordinates.lng,
      );
    } catch (error: any) {
      if (error.response) {
        console.error('Error Response Data:', error.response.data);
        console.error('Status Code:', error.response.status);
        console.error('Response Headers:', error.response.headers);
      } else if (error.request) {
        console.error('No Response Received:', error.request);
      } else {
        console.error('Error:', error.message);
      }
    }
  };

  const handleCategorySelect = (category: CategoryItem) => {
    setSelectedCategory(category);
  };

  const closeModal = () => {
    setSelected(false);
  };

  useEffect(() => {
    const backAction = () => {
      if (selected) {
        closeModal();
        return true;
      }
      return false;
    };

    if (isFocused) {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );
      return () => backHandler.remove();
    }
  }, [isFocused, selected]);

  return (
    <View style={[{ flex: 1 }]}>

      <Map
        pickupLocation={pickupLocation}
        stops={stops}
        dropoffLocation={dropoffLocation}
        onDistanceChange={setDistance}
        onDurationChange={setDuration}
      />

      <Shadow
        distance={10}
        startColor={color.whiteColor}
        offset={[0, 530]}
        style={{
          marginTop: windowHeight(565),
          height: windowHeight(500),
          backgroundColor: isDark ? color.bgDark : color.whiteColor,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      // corners={{topStart: true, topEnd: true}}
      >
        <View>
          <Pressable
            style={[
              styles.whereToButton,
              { backgroundColor: isDark ? color.darkPrimary : color.lightGray },
            ]}
            onPress={() =>
              navigate('LocationDrop', {
                dropoffLocation: dropoffLocation,
                pickupLocation: pickupLocation,
                addNewStop: true,
              })
            }>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={[
                  //  commonStyles.mediumText23,
                  {
                    padding: windowWidth(3),
                    color: isDark ? color.lightgrey2 : color.darkGrey1,
                    textAlign: textRTLStyle,
                    fontSize: fontSizes.FONT20,
                    fontFamily: fonts.regular,
                  },
                ]}>
                Add Stop
              </Text>

              <View style={[{ marginLeft: windowWidth(240) }]}>
                <VerticalLine dynamicHeight={28} color={color.red} />
              </View>

              <View
                style={[
                  {
                    marginLeft: windowWidth(5),
                    height: windowHeight(25),
                    width: windowWidth(20),
                    bottom: windowHeight(6),
                  },
                ]}>
                <Add colors={isDark ? color.lightgrey2 : color.darkBorder} />
              </View>
            </View>
          </Pressable>

          <View style={[{ marginTop: windowHeight(25), top: 15 }]}>
            <TopCategory
              onCategorySelect={handleCategorySelect}
              distance={distance}
              duration={duration}
            />
          </View>
          <DropDownPicker
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            closeOnBackPressed={true}
            setValue={setValue}
            setItems={setItems}
            placeholder="choose payment Method "
            dropDownContainerStyle={[
              styles.dropdownManu,
              { backgroundColor: isDark ? color.bgDark : color.whiteColor },
            ]}
            labelStyle={[
              styles.labelStyle,
              { color: isDark ? color.whiteColor : color.blackColor },
            ]}
            closeAfterSelecting={true}
            listItemLabelStyle={[
              { color: isDark ? color.whiteColor : color.blackColor },
            ]}
            containerStyle={[styles.dropdownContainer]}
            style={styles.dropdown}
          />

          <View style={[{ marginHorizontal: windowWidth(20) }]}>
            <SolidLine color={color.red} width={windowWidth(370)} height={1} />
          </View>
          <View
            style={[
              styles.horizontalView,
              external.mb_5,
              external.fd_row,
              { marginTop: windowHeight(10) },
            ]}>
            <Button
              width={windowWidth(311)}
              height={windowHeight(48)}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title="Confirm"
              fontSize={fontSizes.FONT20}
              onPress={handleSendData}
            />
            

            <TouchableOpacity
              style={[
                external.as_center,
                external.fd_row,
                external.js_space,
                external.ai_center,
                {
                  backgroundColor: color.red,
                  borderColor: color.whiteColor,
                  borderRadius: windowWidth(8),
                  borderWidth: 1,
                  elevation: 8,
                  padding: windowWidth(5),
                  width: windowWidth(50),
                  height: windowHeight(48),
                },
              ]}
              onPress={() => setCalendarModalVisible(true)}>
              {/* <Text
              style={[
                {
                  color: color.red,
                  fontSize: fontSizes.FONT19,
                  fontFamily: fonts.regular,
                  paddingLeft: windowWidth(20),
                },
              ]}>
              Now
            </Text> */}
              <FontAwesome
                name="calendar"
                size={25}
                color={color.whiteColor}
                style={{ left: windowWidth(6) }}
              />
              {/* <Image
                source={Images.Schedule}
                style={
                  (external.ai_center,
                  [
                    {
                      width: windowWidth(40),
                      height: windowHeight(35),
                      resizeMode: 'contain',
                    },
                  ])
                }
              /> */}
            </TouchableOpacity>

            <AlertModal
              showModal={locationError}
              alertMessage={alertMessage}
              backgroundColor={isDark ? color.darkPrimary : color.whiteColor}
              onPressOk={() => {
                if (alertType === 'missingName') {
                  setLocationError(false);
                  setAlertType(null);
                  navigate('EditProfile'); // Navigate to the profile editing page
                } else if (alertType === 'locationError') {
                  setLocationError(false);
                  setAlertType(null);
                }
              }}
              header="Information"
            />

            <CommonModal
              isVisible={calendarModalVisible}
              onPress={() => setCalendarModalVisible(false)}
              value={
                <View>
                  <CalenderDate onPress={handleDateSelect} />
                  {/* <View
                  style={[
                    external.as_center,
                    {marginVertical: 10, marginTop: 20},
                  ]}>
                  <Button
                    onPress={() => setCalendarModalVisible(false)}
                    backgroundColor={color.red}
                    width={windowWidth(180)}
                    height={windowHeight(53)}
                    title={'Continue'}
                  />
                </View> */}
                </View>
              }
            />
          </View>
        </View>
      </Shadow>
    </View>
  );
};

export default CarPick;
