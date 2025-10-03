import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Linking,
  Image,
  TouchableOpacity,
  Vibration,
  Dimensions,
  StyleSheet,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useRoute, useNavigation } from '@react-navigation/native';
import CallModal from './CallModal';
import styles from './styles';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import { useValues } from '../../../../../App';
import Button from '../../../../commonComponent/button';
import color from '../../../../themes/appColors';
import RideContainer from '../rideContainer';
import { useWebSocket } from '../../../../utils/webSocketContext';
import darkMapStyle from '../../../darkMapStyle';
import lightMapStyle from '../../../darkMapStyle/ligthMapStyle';
import CancelModal from '../../../../components/cancelModal';
import AlertModal from '../../../../components/alertModal';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import Images from '../../../../utils/images';
import ExitAppOnDoubleBack from '../../../../components/ExitAppOnDoubleBack';
import * as turf from '@turf/turf';
import axios from 'axios';

import { useGoogleApiKey } from '../../../../utils/GoogleApiKeyContext';
import { red } from 'react-native-reanimated/lib/typescript/Colors';
import api from '../../../../api/axiosAPI';
import { getData, storeData } from '../../../../utils/asyncStorage';
import LoadingModal from '../../../../components/loadingModal';
import { Shadow } from 'react-native-shadow-2';
import Animated, {
  runOnJS,
  runOnUI,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';
import Fontisto from 'react-native-vector-icons/Fontisto';
import CircleButton from '../../../../commonComponent/circleButton';
import Header from '../../../../commonComponent/header';
import DriverInfo from '../../category/driverDetails/components/driverInfo';
import { commonStyles } from '../../../../styles/commonStyle';
import { external } from '../../../../styles/externalStyle';

const { height } = Dimensions.get('window');

type RideAcceptedProps = NativeStackNavigationProp<RootStackParamList>;
type LocationType = {
  latitude: number;
  longitude: number;
};
const RideAccepted = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [proPic, setProPic] = useState()
  const translateY = useSharedValue(height / 2);

  const bottomStyle = StyleSheet.create({
    iconView: {
      marginRight: 10,
    },
    subtitleText: {
      fontWeight: '400',
      fontSize: fontSizes.FONT14,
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

      // backgroundColor: '#f2f2f2',
    },
    bottomSheet: {
      position: 'absolute',
      top: windowHeight(200) / 2.1,
      left: 0,
      right: 0,
      height: height * 2,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      // shadowColor: '#000',
      // shadowOffset: { width: 20, height: 20 },
      // shadowOpacity: 1,
      // shadowRadius: 100,
      // elevation: 10,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    titleText: {
      fontSize: 16,
      fontWeight: 500,
      marginBottom: 5,
    },
    spaceing: {
      padding: 5,
    },
  });

  const gestureHandler = useAnimatedGestureHandler({
    onStart(_, ctx) {
      ctx.startY = translateY.value;
    },
    onActive(event, ctx) {
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd() {
      if (translateY.value < height / 2.4) {
        translateY.value = withSpring(height / 2.5); // Snap to the top
      } else {
        translateY.value = withSpring(height / 2); // Snap to the middle
      }
    },
  });

  // Animated style to control the position of the bottom sheet
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));
  const { navigate } = useNavigation<RideAcceptedProps>();
  const { t, isDark } = useValues();
  const route = useRoute<any>();
  const rideDetail: any = route?.params?.rideDetail;

  const [modalVisible, setModalVisible] = useState(false);
  const [cancelReason, setCancelReason] = useState<string | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showCancelAlertModal, setShowCancelAlertModal] = useState(false);
  const [routeCoordinates, setRouteCoordinates] = useState<LocationType[]>([]);
  const [userLocation, setUserLocation] = useState<LocationType | null>(null);
  const [driverLocation, setDriverLocation] = useState<LocationType | null>(
    null,
  );
  const {
    tripStarted,
    driverArrived,
    activeTrip,
    setTripStarted,
    setDriverArrived,
    noDriverFound
  } = useWebSocket();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [driverHeading, setDriverHeading] = useState<number>(0);
  const googleApiKey = useGoogleApiKey();

  const customMapStyle = useMemo(
    () => (isDark ? darkMapStyle : undefined),
    [isDark],
  );
  const [rideCanceledModal, setRideCanceledModal] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (noDriverFound) {
      setRideCanceledModal(true)
      setMessage(noDriverFound?.responseMessage)
    }
  }, [noDriverFound])

  const fetchRouteFromOSRM = async (
    origin: LocationType,
    destination: LocationType,
  ) => {
    const url = `http://router.project-osrm.org/route/v1/driving/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=full&geometries=polyline`;

    try {
      const response = await axios.get(url);

      if (response.data.routes) {
        const points = response.data.routes[0].geometry;
        return decodePolyline(points);
      } else {
        console.error('No routes found in OSRM response', response.data);
        return [];
      }
    } catch (error) {
      console.error('Error fetching route from OSRM', error);
      return [];
    }
  };

  const [showDriverArrivedMessage, setShowDriverArrivedMessage] =
    useState(false);

  const decodePolyline = (encoded: string) => {
    let points = [];
    let index = 0,
      len = encoded.length;
    let lat = 0,
      lng = 0;

    while (index < len) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += dlng;

      points.push({
        latitude: lat / 1e5,
        longitude: lng / 1e5,
      });
    }
    return points;
  };
  const updateDriverLocation = (loc: any) => {
    setDriverLocation(loc);
  };
  const updateCustomeLocation = (loc: any) => {
    setUserLocation(loc);
  };
  useEffect(() => {
    const userLoc = {
      latitude: 9.01,
      longitude: 38.763611,
    };
    const driverLoc = {
      latitude: 9.002,
      longitude: 38.77,
    };
    runOnUI(() => {
      runOnJS(updateCustomeLocation)(userLoc);
      runOnJS(updateDriverLocation)(driverLoc);
    })();
  }, [rideDetail]);

  const navigation = useNavigation();
  const [driverProfilePicture, setDriverProfilePicture] = useState();
  useEffect(() => {
    if (tripStarted) {
      if (rideDetail) {
        storeData('tripId', rideDetail?.trip_id);
      }
      storeData(
        'startTime',
        tripStarted?.status_changes?.find(x => x.status == 'trip_began')
          ?.timestamp,
      );
      setTripStarted();
      navigation.navigate('RideActive', {
        rideDetail: JSON.stringify(rideDetail)
      });
    } else if (driverArrived) {
      Vibration.vibrate(50);
      setDriverArrived();
      setShowDriverArrivedMessage(true);
    } else if (activeTrip) {
      const latitude = activeTrip?.drivers?.latitude;
      const longitude = activeTrip?.drivers?.longitude;
      if (latitude && longitude) {
        setDriverLocation({ latitude, longitude });
      }
    }
  }, [tripStarted, activeTrip, driverArrived]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setImageLoaded(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (userLocation && driverLocation) {
      const updateRoute = async () => {
        const route = await fetchRouteFromOSRM(driverLocation, userLocation);
        setRouteCoordinates(route);
        const firstPoint = routeCoordinates[0];
        const nextPoint = routeCoordinates[1];

        const bearing = turf.bearing(
          [firstPoint.longitude, firstPoint.latitude],
          [nextPoint.longitude, nextPoint.latitude],
        );

        setDriverHeading(bearing);
      };

      const interval = setInterval(() => {
        const newDriverLocation = {
          latitude: driverLocation.latitude,
          longitude: driverLocation.longitude,
        };

        setDriverLocation(newDriverLocation);
        updateRoute();
      }, 500);

      return () => clearInterval(interval);
    }
  }, [driverLocation]);

  const handleCancelOrder = (reason: string) => {
    setCancelReason(reason);
    setShowCancelModal(false);
    setShowCancelAlertModal(true);
  };

  const [showLoading, setShowLoading] = useState(false);
  const handleCancelConfirmation = async () => {
    try {
      console.log(typeof rideDetail)
      let trip_id;
      if (typeof rideDetail == 'string') {
        trip_id = JSON.parse(rideDetail)?.trip_id;
      } else {
        trip_id = rideDetail?.trip_id;
      }

      const userDataString = await getData('user');
      const userData = userDataString ? JSON.parse(userDataString) : null;
      setShowLoading(true);
      setShowCancelAlertModal(false);
      const response: any = await api.post('/api/v1/gateway/tripOperations', {
        tripId: trip_id,
        type: 'PassengerCanceled_Accepted',
        user_id: userData.id,
      });
      if (response.responseCode === 1) {
        setShowLoading(false);
        navigate('Drawer');
      } else {
        setShowLoading(false);
        console.error(
          'Failed to send request:',
          response.status,
          response.data,
        );
      }
    } catch (error) {
      setShowLoading(false);
      console.error('Error during API request:', error);
    }
  };
  if (!userLocation || !driverLocation) {
    return <Text>Loading map...</Text>;
  }

  const handleMessagePress = () => navigate('ChatScreen');
  const handleCallPress = () => {
    if (rideDetail?.phone_number) {
      const phoneURL = `tel:${rideDetail?.phone_number}`;
      Linking.openURL(phoneURL).catch(err =>
        console.error('Error making phone call:', err),
      );
    }
  };

  const setProPicFUnc = (pp) => {
    setProPic(pp)
  }

  const styless = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      backgroundColor: '#007BFF',
      // padding: 15,
      borderRadius: 5,
    },
    buttonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },
    overlay: {
      flex: 1,

      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: '#FFF',
      // padding: 20,
      borderRadius: 10,

      height: '90%',
      width: '90%',
      paddingHorizontal: 20,
      paddingTop: windowHeight(60),
      alignSelf: 'center',
      elevation: 2,
    },
    modalText: {
      fontSize: 18,
      // marginBottom: 15,
    },
    closeButton: {
      backgroundColor: '#FF0000',
      padding: 10,
      borderRadius: 5,
    },
    closeButtonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },

    stretch: {
      width: '100%',
      height: 200,
      resizeMode: 'contain',
    },
  });

  const redirectToHome=()=>{
    setShowCancelModal(false)
    navigate('Drawer')
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? color.bgDark : color.whiteColor },
      ]}>
      <View
        style={[
          styles.map,
          { backgroundColor: isDark ? color.bgDark : color.whiteColor },
        ]}>
        <MapView
          key={isDark ? 'dark-mode' : 'light-mode'}
          style={styles.map}
          customMapStyle={customMapStyle}
          rotateEnabled={false}
          showsBuildings={false}
          initialRegion={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}>
          {/* // ref={mapRef}> */}
          <Marker
            //   tracksViewChanges={!imageLoaded}
            // anchor={{x: 0.5, y: 0.5}}
            coordinate={userLocation}>
            {/* <Image
              source={Images.mapMarker}
              style={{width: 35, height: 35, resizeMode: 'contain'}}
            /> */}
            <FontAwesome6Icon name="location-dot" size={28} color={color.red} />
          </Marker>
          <Marker
            // tracksViewChanges={!imageLoaded}
            anchor={{ x: 0.5, y: 0.5 }}
            coordinate={driverLocation}
            rotation={driverHeading}>
            <Image
              source={Images.homeMapCar}
              style={{
                width: 40,
                height: 40,
                resizeMode: 'contain',
                transform: [{ rotate: `${driverHeading}deg` }],
              }}
            />
          </Marker>
          <Polyline
            coordinates={routeCoordinates}
            strokeColor={color.lightRed}
            strokeWidth={3}
          />
        </MapView>
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View
            style={[
              bottomStyle.bottomSheet,
              animatedStyle,
              { backgroundColor: isDark ? color.bgDark : color.whiteColor },
            ]}>
            <Shadow
              startColor={isDark ? color.bgDark : color.whiteColor}
              distance={30}
              style={{
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
                width: '100%',
                height: '100%',
              }}>
              <View
                style={[
                  styles.rideContainer,
                  { backgroundColor: isDark ? color.bgDark : color.whiteColor },
                ]}>
                <View
                  style={{
                    height: windowHeight(27),
                    backgroundColor: isDark ? color.bgDark : color.whiteColor,
                  }}>
                  {showDriverArrivedMessage ? (
                    <Text
                      style={[
                        {
                          color: isDark ? color.whiteColor : color.red,
                          fontSize: fontSizes.FONT19,
                        },
                      ]}>
                      The driver has arrived at your location!
                    </Text>
                  ) : (
                    <Text
                      style={[
                        {
                          color: isDark ? color.whiteColor : color.red,
                          fontSize: fontSizes.FONT19,
                        },
                      ]}>
                      The driver is Coming!
                    </Text>
                  )}
                </View>
                <RideContainer
                  status={rideDetail?.type}
                  rideDetail={rideDetail}
                  showIcons
                  onMessagePress={handleMessagePress}
                  onCallPress={handleCallPress}
                  onPress={() => setShowDetailsModal(true)}
                  setProPic={setProPicFUnc}
                />
                <Button
                  title={t('myRide.cancel')}
                  onPress={() => setShowCancelModal(true)}
                  textColor={color.realRed}
                  backgroundColor={isDark ? color.darkGrey1 : color.whiteColor}
                  borderColor={color.red}
                  borderWidth={0.5}
                  height={windowHeight(48)}
                  width={windowWidth(362)}
                />
              </View>
            </Shadow>
          </Animated.View>
        </PanGestureHandler>
      </View>

      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <CallModal onpress={() => setModalVisible(false)} />
      </Modal>
      <AlertModal
        alertMessage={message}
        showModal={rideCanceledModal}
        onPressCancel={redirectToHome}
        onPressOk={redirectToHome} />
      <AlertModal
        showModal={showCancelAlertModal}
        onPressCancel={() => setShowCancelAlertModal(false)}
        alertMessage="Are you sure you want to cancel your order?"
        confirmationButtonText="Yes"
        cancelButtonText="No"
        onPressOk={handleCancelConfirmation}
      />

      <CancelModal
        showModal={showCancelModal}
        onPressReason={handleCancelOrder}
        onPressCancel={() => setShowCancelModal(false)}
      />
      <LoadingModal
        showModal={showLoading}
        loadingMessage="Canceling Request...."
      />
      <ExitAppOnDoubleBack />
      <Modal
        statusBarTranslucent
        visible={showDetailsModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDetailsModal(false)} // Handles hardware back button on Android
      >
        <TouchableWithoutFeedback onPress={() => setShowDetailsModal(false)}>
          <View style={styless.overlay}>
            <TouchableWithoutFeedback>
              <View style={styless.modalContent}>
                <CircleButton
                  onPress={() => setShowDetailsModal(false)}
                  IconComponent={() => (
                    <Fontisto name="close-a" size={20} color={color.red} />
                  )}
                  size={40}
                  style={{ position: 'absolute', right: 0, padding: 20 }}
                />
                <ScrollView
                >
                  <DriverInfo driverDetail={rideDetail} proPic={proPic} />
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default RideAccepted;
