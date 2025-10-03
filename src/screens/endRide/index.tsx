import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation, useRoute, useTheme} from '@react-navigation/native';
import styles from './styles';

import {t} from 'i18next';
import notifee, {
  AndroidImportance,
  AndroidVisibility,
  AndroidCategory,
  EventType,
} from '@notifee/react-native';

import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import {useWebSocket} from '../../utils/webSocketContext';
import {useValues} from '../../../App';
import api from '../../api/axiosAPI';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import Images from '../../utils/images';
import color from '../../themes/appColors';
import SolidLine from '../../commonComponent/solidLine';
import LoadingModal from '../../components/loadingModal';
import LocationDetail from './locationDetail';
import {getData, removeData, storeData} from '../../utils/asyncStorage';
import Entypo from 'react-native-vector-icons/Entypo';
import { Buffer } from 'buffer';

// type navigation = NativeStackNavigationProp<RootStackParamList>;
const EndRide = () => {
  const {colors} = useTheme();
  const {t, isDark} = useValues();
  const [rating, setRating] = useState<number>(0);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const currentDate = new Date();
  const formattedDate = `${String(currentDate.getDate()).padStart(
    2,
    '0',
  )}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${String(
    currentDate.getFullYear(),
  )}`;
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const handleStarPress = (selectedRating: number) => {
    if (!remark) {
      setRatingModalOpen(true);
    }
    setRating(selectedRating);
  };
  const [modalDisplay, setModalDisplay] = useState(false);
  const [driverDetail, setDriverDetail] = useState();
  const [tripDetail, setTripDetail] = useState();
  const [distanceAndDuration, setDistanceAndDuration] = useState();
  const [totalDuration, setTotalDuration] = useState();
  const [statusChanges, setStatusChanges] = useState();
  const [pickupLocation, setPickupLocation] = useState();
  const [dropoffLocation, setDropoffLocation] = useState();
  const [passengerDetail, setPassengerDetail] = useState();
  const [storedTrip, setStoredTrip] = useState();
  const [remark, setRemark] = useState();
  const [tripData, setTripData] = useState();
  const [successModal, setSuccessModalOpen] = useState(false);
  const [rate, setRate] = useState();
  const [profilePicture, setProfilePicture] = useState()
  const route = useRoute<any>();

  const handlePressDone = async () => {
    setModalDisplay(false);
    try {
      setLoading(true);
      if (rating > 0) {
        const payload = {
          userId: tripData?.tripRating?.userId,
          rate: rating,
          tripId: tripData?.trip_id,
          remark: remark,
          userRole: 'DRIVER',
        };
        await api.post('/api/v1/userRatings/driver', payload);
      }
      removeData('tripId');
      removeData('rideDetail');
      navigation.navigate('Drawer');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };


  const getImage=async(detail:any)=>{
    if(detail?.driverDetail){
      const profilePic = JSON.parse(detail?.driverDetail)?.profilePicture;

        if (profilePic) {
          let photoFileName = null;
          if (profilePic.includes('[') == false) {
            photoFileName = profilePic.split('/').pop().split('"')[0];
          } else {
            photoFileName = JSON.parse(profilePic)[0]
              .split('/')
              .pop()
              .split('"')[0];
          }

try{
const response: any = await api.get(
            `/api/v1/file/files/${photoFileName}`,
            {
              responseType: 'arraybuffer',
            },
          );
          if (response) {
            const mimeType = photoFileName.split('.').pop();
            const base64String = Buffer.from(response, 'binary').toString(
              'base64',
            );

            setProfilePicture(`data:image/${mimeType};base64,${base64String}`);
          } else {
            throw new Error('No response data received.');
          }
}
catch(err){
  console.error(err)
}
          
        }
    }
    
  }
  
  useEffect(() => {
    const a = async () => {
      if (route?.params?.trip) {
        const theTrip = route?.params?.trip;
        if (theTrip?.driverDetail) {
          getImage(theTrip)
          setDriverDetail(JSON.parse(theTrip?.driverDetail));
          setTripDetail(theTrip?.finalPrice);
          setDistanceAndDuration(theTrip?.finalPrice);
          setStatusChanges(theTrip?.status_changes);
          setPickupLocation(theTrip?.pickup_location);
          setDropoffLocation(theTrip?.dropOff_location);
          setRate(theTrip?.tripRating);
        } 
        setPassengerDetail(
          JSON.parse(route?.params?.passengerDetail),
        );
        const getDriverRating = async () => {
          const driverRating = await api.get(
            `/api/v1/userRatings/rate/${driverDetail?.id}`,
          );
          setRate(driverRating);
        };
        getDriverRating();
      } 
    };
    a();
  }, [route?.params]);
  const handleClose = () => {
    setSuccessModalOpen(false);
    navigation.navigate('Drawer');
  };

  // Usage
  return (
    <View
      style={[
        styles.mainContainer,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <Text
        style={[
          styles.nameTextStyle,
          {
            textAlign: 'center',
            fontWeight: 400,
            fontSize: fontSizes.FONT20,
            marginTop: windowHeight(57),
            color: isDark ? color.whiteColor : color.blackColor,
          },
        ]}>
        End Trip
      </Text>
      <View
        style={[
          styles.outerContainer,
          {borderColor: isDark ? color.bgDark : color.whiteColor},
        ]}>
        <View
          style={[
            styles.topContainer,
            {backgroundColor: isDark ? color.bgDark : color.whiteColor},
          ]}>
          <Image source={profilePicture ? {uri:profilePicture} : Images.profileUser} style={[styles.profileStyle]} />
          <View style={{alignContent: 'flex-start'}}>
            <Text
              style={[
                styles.nameTextStyle,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              {driverDetail?.name}
            </Text>
            <View style={[styles.ratingContainer]}>
              {/* <Image source={Images.ratingStar} style={[styles.ratingStar]} /> */}
              <Entypo name="star" size={20} color={color.Golden} />
              <Text style={[styles.ratingText]}>
                {`${rate?.total?.toFixed(1)}(${rate?.totalCount})`}
              </Text>
            </View>
          </View>
        </View>
        <View style={{alignItems: 'center', marginTop: windowHeight(57)}}>
          <Text
            style={[
              styles.nameTextStyle,
              {
                fontWeight: 300,
                fontSize: fontSizes.FONT20,
                color: isDark ? color.whiteColor : color.blackColor,
              },
            ]}>
            Total
          </Text>
          <Text
            style={[
              styles.rowValueText,
              {
                fontWeight: 500,
                fontSize: fontSizes.FONT20,
                color: isDark ? color.whiteColor : color.blackColor,
              },
            ]}>
            {tripDetail?.estimate} {tripDetail?.currency_code}
          </Text>
        </View>
        <View
          style={[
            styles.containerReview,
            {flexDirection: 'row', gap: windowWidth(15)},
          ]}>
          {[1, 2, 3, 4, 5].map(index => (
            <TouchableOpacity
              activeOpacity={1}
              key={index}
              onPress={() => handleStarPress(index)}
              style={styles.starIcon}>
              {index <= rating ? (
                // <Image
                //   source={Images.ratingStar}
                //   style={{width: windowWidth(40), height: windowHeight(40)}}
                // />
                <Entypo name="star" size={40} color={color.Golden} />
              ) : (
                // <Image
                //   source={Images.ratingStarEmptyGolden}
                //   style={{width: windowWidth(40), height: windowHeight(40)}}
                // />
                <Entypo name="star-outlined" size={40} color={color.Golden} />
              )}
            </TouchableOpacity>
          ))}
        </View>
        <Text
          onPress={() => setRatingModalOpen(true)}
          style={{...styles.modalText, marginTop: 10, color: color.darkGrey1}}>
          {remark}
        </Text>

        <View style={[styles.midContainer]}>
          {/* <View style={[styles.rowContainer]}>
            <Text style={[styles.rowTitleText]}>Earning</Text>
            <Text style={[styles.rowValueText]}>
              {lastMessage?.fareEstimationPrice?.estimate}
              200
            </Text>
          </View> */}
          <SolidLine color={color.darkGrey} marginVertical={0} />
          <View style={[styles.rowContainer]}>
            <Text
              style={[
                styles.rowTitleText,
                {color: isDark ? color.lightgrey2 : color.darkGrey1},
              ]}>
              Trip Distance
            </Text>
            <Text
              style={[
                styles.rowValueText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              {`${distanceAndDuration?.distance?.toFixed(2)} ${distanceAndDuration?.pricePerDistanceUnit?.split('/')[1]}`}
            </Text>
          </View>
          <SolidLine color={color.darkGrey} />
          <View style={[styles.rowContainer]}>
            <Text
              style={[
                styles.rowTitleText,
                {color: isDark ? color.lightgrey2 : color.darkGrey1},
              ]}>
              {' '}
              Time
            </Text>
            <Text
              style={[
                styles.rowValueText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>{`${(distanceAndDuration?.duration)?.toFixed(
              2,
            )} ${distanceAndDuration?.pricePerTimeUnit?.split('/')[1]}`}</Text>
          </View>
          <SolidLine color={color.darkGrey} />
          <View style={[styles.rowContainer]}>
            <Text
              style={[
                styles.rowTitleText,
                {color: isDark ? color.lightgrey2 : color.darkGrey1},
              ]}>
              Date
            </Text>
            <Text
              style={[
                styles.rowValueText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              {statusChanges &&
                statusChanges[statusChanges?.length - 1]?.timestamp.split(
                  ' ',
                )[0]}
            </Text>
          </View>
          <SolidLine color={color.darkGrey} />
        </View>
        <View style={{marginTop: windowHeight(25)}}>
          <LocationDetail
            locationDetail={null}
            pickUpLocationName={pickupLocation?.description}
            dropOffLocationName={dropoffLocation?.description}
          />
        </View>
        <View style={[styles.submitContainer]}>
          <TouchableOpacity
            style={[styles.submitButton]}
            onPress={handlePressDone}>
            <Text style={[styles.submitText]}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
      <LoadingModal
        showModal={loading}
        onPress={() => {
          setLoading(false);
        }}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={ratingModalOpen}
        onRequestClose={() => {
          setRatingModalOpen(!ratingModalOpen);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text
              ellipsizeMode="tail"
              numberOfLines={1}
              style={styles.modalText}>
              Comment for the driver
            </Text>
            <TextInput
              maxLength={100}
              multiline={true}
              style={styles.input}
              onChangeText={e => {
                setRemark(e);
              }}
              value={remark}
            />
            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => setRatingModalOpen(!ratingModalOpen)}>
              <Text style={styles.textStyle}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default EndRide
