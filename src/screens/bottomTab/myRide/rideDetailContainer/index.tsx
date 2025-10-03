import {
  Image,
  Linking,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from './style';
import Header from '../../../../commonComponent/header';
import {RideDetailContainerProps} from './type';
import Images from '../../../../utils/images';
import {windowHeight, windowWidth} from '../../../../themes/appConstant';
import MapView, {Marker, Polyline, PROVIDER_GOOGLE} from 'react-native-maps';
import {useValues} from '../../../../../App';
import darkMapStyle from '../../../darkMapStyle';
import lightMapStyle from '../../../darkMapStyle/ligthMapStyle';
import FormatDate from '../../../../commonComponent/dateFormatter';
import FormatTime from '../../../../commonComponent/timeFormatter';

import {Buffer} from 'buffer';
import axios from 'axios';
import {useGoogleApiKey} from '../../../../utils/GoogleApiKeyContext';
import color from '../../../../themes/appColors';
import LocationDetail from '../../../endRide/locationDetail';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import api from '../../../../api/axiosAPI';

const RideDetailContainer: React.FC<RideDetailContainerProps> = ({
  rideDetail,
  onPressMore,
}) => {
  const mapRef = useRef<any>(null);
  const [profilePicture, setProfilePicture] = useState<any>();
  const [initialRegion, setInitialRegion] = useState({
    latitude: 9.03,
    longitude: 38.74,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const {isDark} = useValues();
  const customMapStyle = isDark ? darkMapStyle : undefined;

  useEffect(() => {
    const rating = Math.floor(Number(rideDetail?.driverInfo.driverRating));
    setRating(rating);
  }, []);

  useEffect(() => {
    const coordinates = [
      rideDetail?.tripInfo.pickUpLocation,
      rideDetail?.tripInfo.dropOffLocation,
    ];
    if (mapRef.current) {
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: {top: 50, right: 50, bottom: 50, left: 50},
        animated: true,
      });
    }
  }, [rideDetail]);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        let photoUrl = (rideDetail?.driverInfo?.driverPhoto).split('/').pop();
        const driverPhoto = rideDetail?.driverInfo?.driverPhoto;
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

  const makePhoneCall = () => {
    if (rideDetail.driverInfo.phoneNumber) {
      let phoneURL = `tel:${rideDetail.driverInfo.phoneNumber}`;
      Linking.openURL(phoneURL).catch(err =>
        console.error('Error making phone call:', err),
      );
    }
  };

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
            </View>
          );
        })}
        {[...Array(5 - Number(rating))].map((star, index) => {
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
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const mapkey = useGoogleApiKey();
  const fetchRouteCoordinates = async () => {
    try {
      const pickup = `${rideDetail?.tripInfo.pickUpLocation.latitude},${rideDetail?.tripInfo.pickUpLocation.longitude}`;
      const dropoff = `${rideDetail?.tripInfo.dropOffLocation.latitude},${rideDetail?.tripInfo.dropOffLocation.longitude}`;

      const apiKey = mapkey.googleApiKey;
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${pickup}&destination=${dropoff}&key=${apiKey}`,
      );

      if (response.data.routes && response.data.routes.length > 0) {
        const points = response.data.routes[0].overview_polyline.points;
        const decodedPoints: any = decodePolyline(points);
        setRouteCoordinates(decodedPoints);
      } else {
        console.error('No route found in the response.');
      }
    } catch (error) {
      console.error('Error fetching route coordinates:', error);
    }
  };

  const decodePolyline = (t: any, e = 5) => {
    let points = [],
      index = 0,
      lat = 0,
      lng = 0;

    while (index < t.length) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const deltaLat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += deltaLat;

      shift = 0;
      result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const deltaLng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += deltaLng;

      points.push({latitude: lat / 1e5, longitude: lng / 1e5});
    }
    return points;
  };

  useEffect(() => {
    fetchRouteCoordinates();
  }, [rideDetail]);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [remark, setRemark] = useState();
  const handleStarPress = (selectedRating: number) => {
    if (!remark) {
      setRatingModalOpen(true);
    }
    setRating(selectedRating);
  };
  const handlePressDone = async () => {
    setRatingModalOpen(false);
    try {
      //setLoading(true);
      if (rating > 0) {
        const payload = {
          userId: rideDetail?.driver_id,
          rate: rating,
          tripId: rideDetail?.tripId,
          remark: remark,
        };
        await api.post('/api/v1/userRatings/passenger', payload);
      }
    } catch (error) {
      console.log('rating error:', error);
    } finally {
      // setLoading(false);
    }
  };
  return (
    <View
      style={[
        styles.outerContainer,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <View
        style={[
          styles.mainContainer,
          {backgroundColor: isDark ? color.bgDark : color.whiteColor},
        ]}>
        <View style={[styles.driverDetailContainer]}>
          <View style={[styles.leftContainer]}>
            <Image
              source={
                profilePicture ? {uri: profilePicture} : Images.profileUser
              }
              style={[styles.imageStyle]}
            />
            <View style={[styles.driverNameContainer]}>
              <Text
                style={[
                  styles.driverNameText,
                  {color: isDark ? color.whiteColor : color.blackColor},
                ]}>
                {firstName}
                {lastName ? `\n${lastName}` : ''}
              </Text>
              {renderRating()}
              {/* <Text
                style={[
                  styles.ratingText,
                ]}>{`${rideDetail?.driverInfo.driverRating}`}</Text> */}
              {rideDetail?.driverInfo?.driverRating !== null ? (
                <View style={[styles.ratingContainer]}>
                  {renderRating()}
                  <Text
                    style={[
                      styles.ratingText,
                    ]}>{`${rideDetail?.driverInfo.driverRating}`}</Text>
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
                      style={{
                        width: windowWidth(21),
                        height: windowHeight(21),
                      }}>
                      {index <= rating ? (
                        <Entypo name="star" size={20} color={color.Golden} />
                      ) : (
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
            </View>
          </View>

          <View style={[styles.rightContainer]}>
            <TouchableOpacity onPress={makePhoneCall}>
              {/* <Image source={Images.phoneIcon} style={[styles.phoneIcon]} /> */}
              <FontAwesome5Icon name="phone-alt" size={20} color={color.red} />
            </TouchableOpacity>
            <View
              style={[
                styles.verticalLine,
                {borderColor: isDark ? color.whiteColor : color.blackColor},
              ]}
            />
            <TouchableOpacity>
              {/* <Image source={Images.chatIcon} style={[styles.chatIcon]} /> */}
              <Entypo name="chat" size={20} color={color.red} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.solidLineContainer]}>
          <View
            style={[
              styles.solidLine,
              {borderColor: isDark ? color.lightgrey2 : color.blackColor},
            ]}
          />
        </View>

        <View style={[styles.carDetailContainer]}>
          <View style={[styles.carDetailInnerContainer]}>
            <Image source={Images.car2} style={[styles.taxiImage]} />
            <View style={[styles.plateNumberContainer]}>
              <Text
                style={[
                  styles.plateNumberText,
                  {color: isDark ? color.lightGray : color.blackColor},
                ]}>
                {rideDetail?.vehicleInfo.plateNumber}
              </Text>
              <View style={[styles.rideFareContainer]}>
                <Text
                  style={[
                    styles.rideFareText,
                    {color: isDark ? color.lightGray : color.red},
                  ]}>{`ETB `}</Text>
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
          <View style={[styles.carModelContainer]}>
            <Text
              style={[
                styles.carModelText,
                {color: isDark ? color.lightGray : color.lightGrayInput},
              ]}>
              {rideDetail?.vehicleInfo.model}
            </Text>
            <Text
              style={[
                styles.dateText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              {FormatDate(rideDetail?.tripInfo.pickUpTime)}
            </Text>
            <Text
              style={[
                styles.dateText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              {FormatTime(rideDetail?.tripInfo.pickUpTime)}
            </Text>
          </View>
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
        <View style={[styles.mapContainer]}>
          <MapView
            key={isDark ? 'dark-mode' : 'light-mode'}
            initialRegion={initialRegion}
            style={[styles.mapStyle]}
            customMapStyle={customMapStyle}
            ref={mapRef}
            mapType="standard"
            provider={PROVIDER_GOOGLE}
            rotateEnabled={false}>
            <Marker
              coordinate={{
                latitude: rideDetail?.tripInfo.pickUpLocation.latitude,
                longitude: rideDetail?.tripInfo.pickUpLocation.longitude,
              }}>
              <Image
                source={Images.mapMarker}
                style={[
                  {
                    width: windowWidth(35),
                    height: windowHeight(35),
                    resizeMode: 'contain',
                  },
                ]}
              />
            </Marker>
            <Marker
              coordinate={{
                latitude: rideDetail?.tripInfo.dropOffLocation.latitude,
                longitude: rideDetail?.tripInfo.dropOffLocation.longitude,
              }}>
              <Image
                source={Images.homeMapCar}
                style={[
                  {
                    width: windowWidth(35),
                    height: windowHeight(35),
                    resizeMode: 'contain',
                  },
                ]}
              />
            </Marker>
            {/* Route Polyline */}
            {routeCoordinates.length > 0 && (
              <Polyline
                coordinates={routeCoordinates}
                strokeColor={color.red}
                strokeWidth={2}
              />
            )}
          </MapView>
        </View>

        <View
          style={[
            styles.mainLocationContainer,
            {
              marginTop:
                rideDetail?.tripInfo.status == 'Pending'
                  ? windowHeight(35)
                  : rideDetail?.tripInfo.status == 'Canceled'
                  ? windowHeight(40)
                  : windowHeight(80),
            },
          ]}>
          {/* <View style={[styles.iconContainer]}>
            <Image source={Images.mapMarker} style={[styles.iconStylePickUp]} />
            <View style={[styles.iconDashedLine]} />
            <Image source={Images.gpsIcon} style={[styles.iconStyleDropOff]} />
          </View>
          <View style={[styles.locationContainer]}>
            <Text style={[styles.locationText]}>
              {rideDetail?.tripInfo.pickUpLocationName}
            </Text>
            <Text style={[styles.locationText]}>
              {rideDetail?.tripInfo.dropOffLocationName}
            </Text>
          </View> */}
        </View>
        <LocationDetail
          locationDetail={null}
          pickUpLocationName={rideDetail?.tripInfo.pickUpLocationName}
          dropOffLocationName={rideDetail?.tripInfo.dropOffLocationName}
        />
        {/* {rideDetail?.tripInfo.status == 'Pending' && (
          <View style={[styles.buttonOuterContainer]}>
            <TouchableOpacity
              style={[styles.buttonContainer]}
              onPress={onPressMore}>
              <Text style={[styles.buttonText]}>More</Text>
            </TouchableOpacity>
          </View>
        )} */}
        {rideDetail?.tripInfo.status == 'Canceled' && (
          <View style={[styles.solidLineContainer]}>
            <View style={[styles.solidLine, {borderStyle: 'dashed'}]} />
          </View>
        )}

        {rideDetail?.tripInfo.status == 'Canceled' && (
          <View style={[styles.cancelReasonContainer]}>
            <Text style={[styles.cancelReasonHeader]}>Cancellation Reason</Text>
            <Text style={[styles.cancelReasonText]}>
              {rideDetail?.cancelReason}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default RideDetailContainer;
