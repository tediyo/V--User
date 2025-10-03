import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image,
  Linking,
  Dimensions,
  StyleSheet,
  BackHandler,
} from 'react-native';
import MapComponent from './activeMap';
import styles from './styles';
import { Back } from '../../utils/icons/index';
import SolidLine from '../../commonComponent/solidLine/index';
import { useNavigation, useRoute } from '@react-navigation/native';
import TexiDetail from './component/texiDetails';
import DriverData from './component/driverData';
import ModalContect from './component/modalContect';
import { windowHeight, windowWidth } from '../../themes/appConstant';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useWebSocket } from '../../utils/webSocketContext';
import RouteTracker from './newMap';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Shadow } from 'react-native-shadow-2';
import color from '../../themes/appColors';
import fareCalculation from '../../utils/calculation';
import { getData } from '../../utils/asyncStorage';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import { useValues } from '../../../App';
import api from '../../api/axiosAPI';
type Location = {
  latitude: number;
  longitude: number;
};

type RideActiveProp = NativeStackNavigationProp<RootStackParamList>;
const RideActive: React.FC<RideActiveProp> = () => {
  const { navigate } = useNavigation<RideActiveProp>();
  const { endTrip, setEndTrip, activeTrip } = useWebSocket();
  const [modalVisible, setModalVisible] = useState(false);
  const [price, setPrice] = useState(0);
  const [dropOffLocation, setDropOffLocation] = useState<Location>({
    latitude: 9.03,
    longitude: 38.74,
  });

  const route = useRoute<any>();
  const rideDetail: any = route?.params?.rideDetail;
  const [distance, setDistance] = useState(0)
  const [duration, setDuration] = useState(0)
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null); // Reference to keep track of the interval

  const { height } = Dimensions.get('window');
  const [traveledDistance, setTraveledDistance] = useState<number>(0);
  const [prices, setPrices] = useState()
  const handleDistanceUpdate = (distance: number) => {
    setTraveledDistance(distance);
  };
  const { isDark } = useValues();

  useEffect(() => {
    setEndTrip();
    // Start the interval to update time every second
    intervalRef.current = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current); // Cleanup on unmount
  }, []);
  useEffect(() => {
    if (activeTrip) {
      setDistance((activeTrip?.drivers?.traveledDistance / 1000))
      setDuration((activeTrip?.drivers?.duration))
    }
  }, [activeTrip])

  useEffect(() => {
    const getCategoryPrice = async () => {
      if (rideDetail) {
        const categoryId = JSON.parse(rideDetail)?.fareEstimationPrice?.vehicleCategoryId
        try {
          const thePrice = await api.get(`/api/v1/fare/${categoryId}`)
          setPrices(thePrice)
        }
        catch (err) {
          console.error(err)
        }
      }
    }
    getCategoryPrice()
  }, [])

  useEffect(() => {
    const TraveledPrice = prices?.distanceCharge?.baseCharge + (distance) * prices?.distanceCharge?.pricePerUnit + (time / 3600) * prices?.rideTimeCharge?.rideTimePricePerUnit
    setPrice(TraveledPrice);
  }, [distance]);

  // Formatting time into hours, minutes, and seconds
  const formatTime = (seconds) => {
    // Calculate hours and minutes
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);


    // Format as two-digit numbers
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds % 60).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  const [driverData, setDriverData] = useState();

  useEffect(() => {
    const fetch = async () => {
      if (rideDetail) {
        const parsedData = JSON.parse(rideDetail);
        const dl = parsedData?.location?.dropOffLocation;
        setDropOffLocation({ latitude: dl?.latitude, longitude: dl?.longitude });
        setDriverData(parsedData);
      }
    };
    fetch();
  }, []);

  const handleCallPress = () => {
    if (endTrip?.phone_number) {
      let phoneURL = `tel:${endTrip?.phone_number}`;
      Linking.openURL(phoneURL).catch((err: any) =>
        console.error('Error making phone call:', err),
      );
    }
  };

  const gotoChat = () => {
    navigate('ChatScreen');
  };

  const translateY = useSharedValue(height / 2);
  const navigation = useNavigation();
  const gestureHandler = useAnimatedGestureHandler({
    onStart(_, ctx) {
      ctx.startY = translateY.value;
    },
    onActive(event, ctx) {
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd() {
      if (translateY.value < height / 1.7) {
        translateY.value = withSpring(height / 2); // Snap to the top
      } else {
        translateY.value = withSpring(height / 1.45); // Snap to the middle
      }
    },
  });
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));
  const styles1 = StyleSheet.create({
    bottomSheet: {
      position: 'absolute',
      top: windowHeight(400) / 3,
      left: 0,
      right: 0,
      height: height * 2,
      backgroundColor: 'white',
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      // shadowColor: '#000',
      // shadowOffset: { width: 20, height: 20 },
      // shadowOpacity: 1,
      // shadowRadius: 100,
      // elevation: 10,
    },
  });
  BackHandler.addEventListener('hardwareBackPress', function () {
    navigation.navigate('Drawer');
    return true;
  });
  return (
    <View style={[styles.container]}>
      {/* <Drawer/> */}
      {/* <TouchableOpacity style={styles.backBtn} onPress={goBack}>
        <Back />
      </TouchableOpacity> */}

      <View style={styles.mapSection}>
        <RouteTracker
          dropoff={dropOffLocation}
          onDistanceUpdate={handleDistanceUpdate}
          navigation={undefined}
        />
      </View>
      <View />
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View
          style={[
            styles1.bottomSheet,
            { backgroundColor: isDark ? color.bgDark : color.whiteColor },
            animatedStyle,
          ]}>
          <Shadow
            distance={30}
            startColor={isDark ? color.bgDark : color.whiteColor}
            style={{ borderTopRightRadius: 30, borderTopLeftRadius: 30 }}>
            {/* <View style={styles.card}> */}
            {/* <View style={[styles.subContainer, styles.CardContainer]}> */}
            <View style={[styles.profileContainer, { flexDirection: 'row' }]}>
              <DriverData driverData={driverData} />
              <View
                style={{ flexDirection: 'row', zIndex: 2, gap: windowWidth(17) }}>
                <TouchableOpacity onPress={handleCallPress}>
                  {/* <Image source={Images.phoneIcon} style={[styles.phoneIcon]} /> */}
                  <FontAwesome5Icon
                    name="phone-alt"
                    size={20}
                    color={color.red}
                  />
                </TouchableOpacity>
                <View style={[styles.verticalLine]} />
                <TouchableOpacity onPress={gotoChat}>
                  {/* <Image source={Images.chatIcon} style={[styles.chatIcon]} /> */}
                  <Entypo name="chat" size={20} color={color.red} />
                </TouchableOpacity>
              </View>
            </View>

            <Modal
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => setModalVisible(false)}>
              <ModalContect onpress={() => setModalVisible(false)} />
            </Modal>

            <View style={[styles.TaxiDetail]}>
              <TexiDetail driverData={driverData} />
            </View>

            <View style={styles.solidLine}>
              <SolidLine />
            </View>

            {/* Displaying the distance, price, and estimated time */}
            <View>
              <View style={[styles.customContainer]}>
                <Text
                  style={[
                    styles.customText,
                    { color: isDark ? color.lightgrey2 : color.darkBorder },
                  ]}>
                  Price
                </Text>
                <Text style={styles.customTextValue}>
                  {`${price.toFixed(2)}` + ' ETB'}
                </Text>
              </View>

              <View style={[styles.customContainer]}>
                <Text
                  style={[
                    styles.customText,
                    { color: isDark ? color.lightgrey2 : color.darkBorder },
                  ]}>
                  Total Distance
                </Text>
                <Text style={styles.customTextValue}>

                  {distance?.toFixed(2)} KM
                </Text>
              </View>

              <View style={[styles.customContainer]}>
                <Text
                  style={[
                    styles.customText,
                    { color: isDark ? color.lightgrey2 : color.darkBorder },
                  ]}>
                  Traveled Time
                </Text>
                <Text style={styles.customTextValue}>{formatTime(duration)}</Text>
              </View>
            </View>

            {/* <View style={styles.solidLine}>
            <SolidLine />
          </View> */}

            {/* Display Passenger Details */}
            {/* {passengerDetails && (
                        <View style={styles.profileContainer}>
                            <Text>Name: {passengerDetails.name}</Text>
                            <Text>Phone: {passengerDetails.phoneNumber}</Text>
                            <Text>Status: {passengerDetails.userStatus}</Text>
                        </View>
                    )} */}
            {/* </View> */}
            {/* </View> */}
          </Shadow>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

export default RideActive;
