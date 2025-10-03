import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  BackHandler,
  Text,
  TouchableOpacity,
  Pressable,
  Platform,
  Linking,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {
  RouteProp,
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import DropDownPicker from 'react-native-dropdown-picker';
import { commonStyles } from '../../styles/commonStyle';
import TodayOfferContainer from '../../components/homeScreen/todaysOffer';
import TopCategory from '../../components/homeScreen/topCategory/index';
import styles from './styles';
import { useValues } from '../../../App';
import CommonModal from '../../commonComponent/commonModel/index';
import Button from '../../commonComponent/button/index';
import { external } from '../../styles/externalStyle';
import color from '../../themes/appColors';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';
import Map from '../../commonComponent/MapView';
import { Calender, Car, History } from '../../utils/icons';
import PickUpDetails from '../../components/pickUpDetails';
import FavoriteLocation from '../../components/homeScreen/headerContainer/favoriteLocation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CalenderDate from '../../screens/dateTimeSchedule/index';
import { RootStackParamList } from '../../navigation/types';
import api from '../../api/axiosAPI';
import { lineContainer } from '../../styles/darkStyle';
import fonts from '../../themes/appFonts';
import SolidLine from '../../commonComponent/solidLine';
import { recentData } from '../../data/recentData';
import LocationDrop from '../locationDrop';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import Images from '../../utils/images';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VerticalLine from '../../commonComponent/verticalLine';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import HomeMap from './component/homeMap';
import LoadingModal from '../../components/loadingModal';
import IntentLauncher, { IntentConstant } from 'react-native-intent-launcher';
import AlertModal from '../../components/alertModal';
import useFetchGoogleApiKey from '../../api/MapKeyApi';
import { useGoogleApiKey } from '../../utils/GoogleApiKeyContext';
import Geolocation from 'react-native-geolocation-service';
import {
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from 'react-native-gesture-handler';
import { getData } from '../../utils/asyncStorage';
import Swiper from 'react-native-swiper';
import { Shadow } from 'react-native-shadow-2';
import Icon from 'react-native-vector-icons/FontAwesome';

//bottom window

import Animated, {
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useWebSocket } from '../../utils/webSocketContext';
import { AppConstants } from '../../utils/appConstants';
import { openDatabase } from 'react-native-sqlite-storage';
import DeviceInfo from 'react-native-device-info';
import DynamicIsland from '../../commonComponent/dynamicIsland';

const { height } = Dimensions.get('window');

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;
const HomeScreen: React.FC = () => {
  const { textColorStyle, isDark, viewRTLStyle, t, textRTLStyle } = useValues();
  const {
    endTrip,
    activeTrip,
    setActiveTrip,
    setEndTrip,
    setDriverArrived,
    setDriverFound,
    setNoDriverFound,
    setTripStarted,
  } = useWebSocket();

  const route = useRoute<RouteProp<RootStackParamList, 'HomeScreen'>>();
  const passedLocations = route.params?.selectedLocations || [];
  const isFocused = useIsFocused();
  const [selected, setSelected] = useState(false);
  const [showLoading, setShowLoading] = useState(true);
  const { navigate } = useNavigation<ProfileScreenProps>();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [dropoffLocationHistory, setDropoffLocationHistory] = useState([]);

  const [pickupLocation, setPickupLocation] = useState();
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>();

  const [initialRegion, setInitialRegion] = useState<any>();

  const { googleApiKey } = useGoogleApiKey();

  //bottom

  // Shared value to control the bottom sheet position
  const translateY = useSharedValue(height / 2.1);
  const navigation = useNavigation();
  // Gesture handler for dragging the bottom sheet
  const db = openDatabase({ name: 'LocationsDB.db' });

  useEffect(() => {
    if (endTrip) {
      navigate('EndRide');
    }
  }, [endTrip]);
  useFocusEffect(
    useCallback(() => {
      const fetchData = () => {
        db.transaction(tx => {
          tx.executeSql(
            `SELECT * FROM History ORDER BY id DESC LIMIT 3`,
            [],
            (tx, results: any) => {
              let locations = [];
              for (let i = 0; i < results.rows.length; i++) {
                locations.push(results.rows.item(i));
              }
              setDropoffLocationHistory(locations);
            },
            (error: any) => {
              console.error('Error fetching users:', error);
            },
          );
        });
      };
      fetchData();
      return () => { };
    }, []), // Dependency array for useCallback
  );
  useEffect(() => {
    if (activeTrip) {
      console.log(activeTrip);
    }
  }, []);

  const gestureHandler = useAnimatedGestureHandler({
    onStart(_, ctx) {
      ctx.startY = translateY.value;
    },
    onActive(event, ctx) {
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd() {
      //console.log(translateY.value, height);
      // Snap to top or bottom based on position
      if (translateY.value < height / 3) {
        runOnJS(navigation.navigate)('LocationDrop', {
          pickupLocation: pickupLocation,
        });
        translateY.value = withSpring(height / 2.1); // Snap to the top
      } else {
        translateY.value = withSpring(height / 2.1); // Snap to the middle
      }
    },
  });

  // Animated style to control the position of the bottom sheet
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));
  //
  useFocusEffect(
    useCallback(() => {
      setActiveTrip();
      setEndTrip();
      setDriverArrived();
      setDriverFound();
      setNoDriverFound();
      setTripStarted();
      requestLocationPermission();
    }, []),
  );
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('authToken');

        const user = userJson ? JSON.parse(userJson) : null;

        //console.log('User:', user);
        //console.log('Token:', token);
      } catch (error) {
        console.error('Error retrieving data from AsyncStorage:', error);
      }
    };

    fetchData();
  }, []);

  const intervalId = setInterval(async () => {
    const isLocationEnabled = await DeviceInfo.isLocationEnabled();

    clearInterval(intervalId);
    if (!pickupLocation && isLocationEnabled) {
      // setShowLoading(true);

      await requestLocationPermissionProcess(); // Continue permission process
    }
  }, 1000);

  const [showModal, setShowModal] = useState(false);
  const requestLocationPermission = async () => {
    try {
      Geolocation.getCurrentPosition(
        async position => {
          await requestLocationPermissionProcess();
        },
        error => {
          if (error.code === 1 || error.code === 2) {
            // setShowModal(true);
          } else {
            // Handle other types of errors if needed
          }
        },
        { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
      );
    } catch (error) {
      //console.log('Error checking location services:', error);
    }
  };

  const handleGoToSettings = async () => {
    setShowModal(false);

    if (Platform.OS === 'android') {
      IntentLauncher.startActivity({
        action: 'android.settings.LOCATION_SOURCE_SETTINGS',
      });
    } else {
      Linking.openURL('App-Prefs:root=LOCATION_SERVICES'); // iOS
    }

    // Re-check location services after returning from settings
    const intervalId = setInterval(() => {
      Geolocation.getCurrentPosition(
        async position => {
          clearInterval(intervalId);
          setShowModal(false);
          // setShowLoading(true);

          await requestLocationPermissionProcess(); // Continue permission process
        },
        error => {
          //console.log('Location services still disabled', error);
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 10000,
        },
      );
    }, 1000);
  };

  const requestLocationPermissionProcess = async () => {
    try {
      const result = await request(
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );

      if (result === RESULTS.GRANTED) {
        Geolocation.getCurrentPosition(
          async position => {
            const { latitude, longitude } = position.coords;
            setCurrentLocation({ latitude, longitude });
            sendLocationToServer(latitude, longitude);

            const address = await getAddressFromCoordinates(
              latitude,
              longitude,
            );
            setPickupLocation(address);
            setShowLoading(false);
            setInitialRegion({
              latitude,
              longitude,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            });
          },
          error => {
            setAlertHeader('Error');
            setAlertMessage('Failed to get current location.');
            setShowAlert(true);
          },
          { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
        );
      } else {
        setAlertHeader('Error');
        setAlertMessage(
          'Permission Denied ' +
          ' Location permission is required to use this feature.',
        );
        setShowAlert(true);
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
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

  useEffect(() => { }, [FavoriteLocation]);

  const [onlineLocationSent, setOnlineLocationSent] = useState(false);



  const sendLocationToServer = async (latitude: any, longitude: any) => {
    if (!initialRegion) {
      return;
    }
    try {
      const userDataString = await getData('user');
      const userData = userDataString ? JSON.parse(userDataString) : null;
      const response = await api.post('/api/v1/gateway/updateLocation', {
        longitude,
        latitude,
        userUUID: userData.id,
        userType: 'PASSENGER',
        userStatus: 'ONLINE',
      });

      setOnlineLocationSent(true);
    } catch (error) {
      setOnlineLocationSent(false);
      console.error('Error sending locationn:', error);
    }
  };



  const closeModal = () => {
    setSelected(false);
  };

  const handleExit = async () => {
    setSelected(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    BackHandler.exitApp();
    return true;
  };

  useEffect(() => {
    const backAction = () => {
      setSelected(true);
      return true;
    };

    if (isFocused) {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );
      return () => backHandler.remove();
    }
  }, [isFocused]);

  useEffect(() => {
    const fetchRecentData = async () => {
      try {
        const storedRecentData = await AsyncStorage.getItem('recentData');
        if (storedRecentData) {
          setRecentData(JSON.parse(storedRecentData));
        }
      } catch (error) {
        console.error('Error retrieving recent data from AsyncStorage:', error);
      }
    };

    fetchRecentData();
  }, [recentData]);

  const styles = StyleSheet.create({
    iconView: {
      marginRight: 10,
    },
    subtitleText: {
      fontWeight: '400',
      fontSize: fontSizes.FONT13,
      color: color.blackColor,
      lineHeight: windowHeight(22),
    },
    whereToButton: {
      backgroundColor: color.buttonBg,
      borderRadius: 5,
      color: color.whiteColor,
      padding: 5,
      marginBottom: 20,
    },
    container: {
      flex: 1,

    },
    bottomSheet: {
      position: 'absolute',
      top:
        dropoffLocationHistory.length == 3
          ? windowHeight(180)
          : dropoffLocationHistory.length == 2
            ? windowHeight(260)
            : dropoffLocationHistory.length == 1
              ? windowHeight(340)
              : windowHeight(400),
      left: 0,
      right: 0,
      height: height * 2,
      backgroundColor: 'white',
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    titleText: {
      fontSize: fontSizes.FONT15,
      fontWeight: '500',
      marginBottom: 5,
    },
    spaceing: {
      padding: 5,
    },
  });
  return (
    <View style={[{ flex: 1 }]}>
      <HomeMap initialRegion={initialRegion} />
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View
          style={[
            styles.bottomSheet,
            animatedStyle,
            { backgroundColor: isDark ? color.bgDark : color.whiteColor },
          ]}>
          <Shadow
            startColor={isDark ? color.bgDark : color.whiteColor}
            distance={30}
            style={{
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              width: '100%',
              height: '100%',
            }}>
            <View style={styles.content}>
              <Pressable
                style={[styles.whereToButton]}
                onPress={() => {
                  navigate('LocationDrop', {
                    // dropoffLocation: item.subtitle,
                    pickupLocation: pickupLocation,
                  })
                }
                }>
                <Text
                  style={[
                    commonStyles.mediumText23,

                    {
                      margin: windowWidth(10),
                      paddingLeft: windowWidth(10),
                      color: styles.whereToButton.color,
                      textAlign: textRTLStyle,
                      fontSize: fontSizes.FONT20,
                      fontWeight: '300',
                    },
                  ]}>
                    {t('home.whereTo')}
                </Text>
              </Pressable>

              <ScrollView
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled={true}
                style={[
                  {
                    width: windowWidth(400),
                    maxHeight: windowHeight(460),
                    height: windowHeight(460),
                  },
                ]}>
                <View style={[styles.mapView]}>
                  {dropoffLocationHistory.length > 0 ? (
                    dropoffLocationHistory.map(item => (
                      <TouchableOpacity
                        key={item?.id}
                        onPress={() =>
                          navigate('LocationDrop', {
                            dropoffLocation: item?.subTitle,
                            pickupLocation: pickupLocation,
                          })
                        }>
                        <View>
                          <View
                            style={[
                              external.pv_10,
                              { flexDirection: viewRTLStyle },
                              styles.spaceing,
                            ]}>
                            <View style={[styles.iconView]}>
                              <History />
                            </View>
                            <View
                              style={{
                                width: '80%',
                              }}>
                              <Text
                                style={[
                                  styles.titleText,
                                  {
                                    color: isDark
                                      ? color.lightGray
                                      : color.blackColor,
                                    textAlign: textRTLStyle,
                                  },
                                ]}>
                                {item?.title}
                              </Text>
                              <Text
                                numberOfLines={1}
                                style={[
                                  styles.subtitleText,
                                  {
                                    textAlign: textRTLStyle,
                                    color: isDark
                                      ? color.lightgrey2
                                      : color.darkBorder,
                                  },
                                ]}>
                                {item.subTitle}
                              </Text>
                            </View>
                          </View>
                          <View style={external.mh_10}>
                            <SolidLine color={color.lightGray} />
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))
                  ) : (
                    <></>
                  )}
                </View>

                <CommonModal
                  isVisible={selected}
                  onPress={closeModal}
                  value={
                    <View>
                      <View
                        style={{
                          alignSelf: 'center',
                          width: windowWidth(260),
                          height: windowHeight(30),
                        }}>
                        <Text
                          style={[
                            external.ti_center,
                            {
                              color: isDark
                                ? color.lightgrey2
                                : color.darkBorder,
                              fontSize: 18,
                            },
                          ]}>
                          {t('common.exitTitle')}
                        </Text>
                      </View>
                      <View
                        style={[
                          external.ai_center,
                          external.js_space,
                          external.mv_15,
                          {
                            flexDirection: viewRTLStyle,
                            marginHorizontal: windowWidth(30),
                          },
                        ]}>
                        <Button
                          width={windowWidth(120)}
                          height={windowHeight(45)}
                          title={t('common.no')}
                          onPress={closeModal}
                          borderRadius={8}
                          backgroundColor={color.red}
                          fontSize={18}
                        />
                        <Button
                          width={windowWidth(120)}
                          height={windowHeight(45)}
                          backgroundColor={
                            isDark ? color.lightgrey2 : color.lightGray
                          }
                          title={'Yes'}
                          textColor={
                            isDark ? color.blackColor : color.darkBorder
                          }
                          onPress={handleExit}
                          borderRadius={8}
                          fontSize={18}
                        />
                      </View>
                    </View>
                  }
                />
              </ScrollView>
            </View>
          </Shadow>
        </Animated.View>
      </PanGestureHandler>

      {/* </GestureHandlerRootView> */}

      <AlertModal
        showModal={showAlert}
        onPressOk={() => setShowAlert(false)}
        alertMessage={alertMessage}
        header={alertHeader}
      />

      <LoadingModal
        showModal={showLoading}
        loadingMessage="Finding Current Location...."
      />
    </View>
  );
};

export default HomeScreen;
