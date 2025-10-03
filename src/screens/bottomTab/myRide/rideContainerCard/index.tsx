import {
  Image,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {styles} from './style';
import {RideContainerCardProps} from './type';
import color from '../../../../themes/appColors';
import Images from '../../../../utils/images';
import FormatTime from '../../../../commonComponent/timeFormatter';
import {windowHeight, windowWidth} from '../../../../themes/appConstant';
import FormatDate from '../../../../commonComponent/dateFormatter';
import api from '../../../../api/axiosAPI';
import LocationDetail from '../../../endRide/locationDetail';
import {Buffer} from 'buffer';
import Entypo from 'react-native-vector-icons/Entypo';
import {useValues} from '../../../../../App';

const RideContainerCard: React.FC<RideContainerCardProps> = ({
  rideDetail,
  onPress,
  index,
}) => {
  const [statusBackgroundColor, setStatusBackgroundColor] = useState<any>();
  // const [rating, setRating] = useState<any>(0);
  const [formatedPickUpLocation, setFormatedPickUpLocation] =
    useState<string>();
  const [formatedDropOffLocation, setFormatedDropOffLocation] =
    useState<string>();

  useEffect(() => {
    const statusColor = rideDetail?.tripInfo.status;
    switch (statusColor) {
      case 'Active': {
        setStatusBackgroundColor(color.activeStatus);
        break;
      }
      case 'Pending': {
        setStatusBackgroundColor(color.pendingStatus);
        break;
      }
      case 'Completed': {
        setStatusBackgroundColor(color.completedStatus);
        break;
      }
      case 'Canceled': {
        setStatusBackgroundColor(color.whiteColor);
      }
    }
    const rating = Math.floor(Number(rideDetail?.driverInfo.driverRating));
    setRating(rating);
  }, []);
  const {isDark} = useValues();

  useEffect(() => {
    if (rideDetail?.tripInfo?.pickUpLocationName) {
      if (rideDetail?.tripInfo?.pickUpLocationName.length > 21) {
        const pickUp = rideDetail?.tripInfo?.pickUpLocationName;
        const choppedPickUp: string = pickUp.slice(0, 21) + '...';
        setFormatedPickUpLocation(choppedPickUp);
      } else {
        setFormatedPickUpLocation(rideDetail?.tripInfo?.pickUpLocationName);
      }

      if (rideDetail?.tripInfo?.dropOffLocationName.length > 21) {
        const dropOff: string = rideDetail?.tripInfo?.dropOffLocationName;
        const choppedDropOff: string = dropOff.slice(0, 21) + '...';
        setFormatedDropOffLocation(choppedDropOff);
      } else {
        setFormatedDropOffLocation(rideDetail?.tripInfo?.dropOffLocationName);
      }
    }
  }, []);

  const renderRating = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: windowWidth(5),
        }}>
        {/* {[...Array(rating)].map((star, index) => {
          return (
            <View
              key={index}
              style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={Images.ratingStar}
                style={{width: windowWidth(21), height: windowHeight(21)}}
              />
                  <Entypo name="star" size={20} color={color.Golden} />
            </View>
          );
        })}
        {[...Array(5 - rating)].map((star, index) => {
          return (
            <View
              key={index}
              style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={Images.ratingStarEmptyGolden}
                style={{width: windowWidth(21), height: windowHeight(21)}}
              />
            </View>
          );
        })} */}
      </View>
    );
  };
  const driverName = rideDetail?.driverInfo.driverName || '';
  let firstName = driverName;
  let lastName = '';

  if (driverName.includes(' ')) {
    const nameParts = driverName.split(' ');
    firstName = nameParts[0];
    lastName = nameParts.slice(1).join(' ');
  }

  if (firstName.length > 10) {
    lastName = `${firstName.slice(10)} ${lastName}`.trim();
    firstName = firstName.slice(0, 10);
  }

  if (lastName.length > 10) {
    lastName = `${firstName.slice(firstName.length)} ${lastName}`.trim();
    firstName = firstName.slice(0, firstName.length);
  }
  const [profilePicture, setProfilePicture] = useState<string | null>(
    rideDetail?.driverDetail?.driver_photo,
  );
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [remark, setRemark] = useState();
  const handleStarPress = (selectedRating: number) => {
    if (!remark) {
      setRatingModalOpen(true);
    }
    setRating(selectedRating);
  };
  useEffect(() => {
    const fetchImage = async () => {
      try {
        let photoUrl: any = (rideDetail?.driverInfo?.driverPhoto + '"')
          .split('/')
          .pop();
        const driverPhoto = '"' + rideDetail?.driverInfo?.driverPhoto + '"';

        if (
          driverPhoto[driverPhoto.length - 1] === '"' ||
          driverPhoto[driverPhoto.length - 1] === "'"
        ) {
          const photo = (rideDetail?.driverInfo?.driverPhoto)
            .split('/')
            .pop()
            .split('"')[0];
          photoUrl = photo;
        }

        const response1: any = await api.get(`/api/v1/file/files/${photoUrl}`, {
          responseType: 'arraybuffer',
        });

        // console.log('response: ', response1);
        if (response1) {
          const mimeType = photoUrl.split('.').pop();
          const base64String = Buffer.from(response1, 'binary').toString(
            'base64',
          );
          setProfilePicture(`data:image/${mimeType};base64,${base64String}`);
        }
      } catch (error) {
        console.error('Error fetching driver photo: ', error);
      }
    };
    fetchImage();
  }, [rideDetail]);
  const [loading, setLoading] = useState(false);
  const [driverRating, setDriverRating] = useState<any>(
    rideDetail?.driverInfo?.driverRating,
  );
  const handlePressDone = async () => {
    setRatingModalOpen(false);
    try {
      setLoading(true);
      if (rating > 0) {
        const payload = {
          userId: rideDetail?.driver_id,
          rate: rating,
          tripId: rideDetail?.tripId,
          remark: remark,
        };
        const response = await api.post(
          '/api/v1/userRatings/passenger',
          payload,
        );
      }
      setDriverRating(rating);
    } catch (error) {
      console.log('rating error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.mainContainer,
        {
          position: 'relative',
          shadowColor: color.whiteColor,
          marginTop: index == 0 ? windowHeight(20) : windowHeight(8),
        },
      ]}
      onPress={onPress}
      activeOpacity={0.9}>
      <View
        style={[
          styles.innerContainer,
          {
            position: 'relative',
            paddingTop: index == 0 ? windowHeight(0) : windowHeight(15),
            paddingBottom: windowHeight(25),
            backgroundColor: isDark ? color.darkPrimary : color.whiteColor,
          },
        ]}>
        <View style={[styles.driverProfileContainer]}>
          <View style={[styles.driverLeftContainer]}>
            <View style={[styles.imageContainer]}>
              <Image
                source={
                  profilePicture ? {uri: profilePicture} : Images.profileUser
                }
                style={[styles.imageStyle]}
              />
              <View
                style={[
                  styles.statusIndicator,
                  {backgroundColor: statusBackgroundColor || null},
                ]}
              />
            </View>
            <View style={[styles.nameContainer]}>
              <Text
                style={[
                  styles.nameText,
                  {
                    color: isDark ? color.whiteColor : color.blackColor,
                  },
                ]}>
                {firstName}
                {lastName ? `\n${lastName}` : ''}
              </Text>
              {/* <Text style={[styles.carTypeText]}>{rideDetail?.vehicleInfo.model}</Text> */}

              <View style={[styles.rideFareContainer]}>
                <Text
                  style={[
                    styles.rideFareText,
                    {
                      color: isDark ? color.lightGray : color.red,
                    },
                  ]}>{`ETB`}</Text>
                <Text
                  style={[
                    styles.rideFareValueText,
                    {color: isDark ? color.lightGray : color.red},
                  ]}>
                  {Number(rideDetail?.billInfo.rideFare) +
                    Number(rideDetail?.billInfo.totalAccessFee) -
                    Number(rideDetail?.billInfo.couponSaving)}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.rightContainer]}>
            {driverRating !== null ? (
              <View style={[styles.ratingContainer]}>
                {renderRating()}
                <Text style={[styles.ratingText]}>{driverRating}</Text>
                <Entypo name="star" size={20} color={color.Golden} />
              </View>
            ) : (
              <View
                style={[
                  styles.ratingContainer,
                  {flexDirection: 'row', gap: windowWidth(5)},
                ]}>
                {[1, 2, 3, 4, 5].map(index => (
                  <TouchableOpacity
                    activeOpacity={1}
                    key={index}
                    onPress={() => handleStarPress(index)}
                    style={{width: windowWidth(21), height: windowHeight(21)}}>
                    {index <= rating ? (
                      // <Image
                      //   source={Images.ratingStar}
                      //   style={{
                      //     width: windowWidth(21),
                      //     height: windowHeight(21),
                      //   }}
                      // />
                      <Entypo name="star" size={20} color={color.Golden} />
                    ) : (
                      // <Image
                      //   source={Images.ratingStarEmptyGolden}
                      //   style={{
                      //     width: windowWidth(21),
                      //     height: windowHeight(21),
                      //   }}
                      // />
                      <Entypo
                        name="star-outlined"
                        size={20}
                        color={color.Golden}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
            <View style={[styles.dateContainer]}>
              <Text
                style={[
                  styles.dateText,
                  {
                    color: isDark ? color.lightgrey2 : color.blackColor,
                  },
                ]}>
                {FormatDate(rideDetail?.tripInfo.pickUpTime)}
              </Text>
              <Text
                style={[
                  styles.dateText,
                  {color: isDark ? color.lightgrey2 : color.blackColor},
                ]}>
                {FormatTime(rideDetail?.tripInfo.pickUpTime)}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.dashContainer]}>
          <View
            style={[
              styles.dashedLine,
              {borderColor: isDark ? color.lightgrey2 : color.blackColor},
            ]}
          />
        </View>

        <LocationDetail
          locationDetail={null}
          pickUpLocationName={formatedPickUpLocation}
          dropOffLocationName={formatedDropOffLocation}
        />
      </View>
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
              onChangeText={(e: any) => {
                setRemark(e);
              }}
              value={remark}
            />
            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={handlePressDone}>
              <Text style={styles.textStyle}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </TouchableOpacity>
  );
};

export default RideContainerCard;
