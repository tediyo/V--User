import { Image, Text, TouchableOpacity, View, Linking } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import Images from '../../../../utils/images';
import { styles } from './style';
import { commonStyles } from '../../../../styles/commonStyle';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { RideContainerProps } from './types';
import LineContainer from '../../../../commonComponent/lineContainer/index';
import LocationDetails from '../../../../commonComponent/locationDetails';
import { useValues } from '../../../../../App';
import { Star, Message, Call } from '../../../../utils/icons'; // Import your icons
import color from '../../../../themes/appColors';
import FormatTime from '../../../../commonComponent/timeFormatter';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import TexiDetail from '../../../rideActive/component/texiDetails';
import { useWebSocket } from '../../../../utils/webSocketContext';
import darkMapStyle from '../../../darkMapStyle';
import lightMapStyle from '../../../darkMapStyle/ligthMapStyle';
import { external } from '../../../../styles/externalStyle';
import SolidLine from '../../../../commonComponent/solidLine';
import api from '../../../../api/axiosAPI';
import { Buffer } from 'buffer';
import { useGoogleApiKey } from '../../../../utils/GoogleApiKeyContext';
import CountdownTimer from '../RideAccepted/countdown';
import { storeData } from '../../../../utils/asyncStorage';
import atob from 'atob';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';

const RideContainer: React.FC<RideContainerProps> = ({
  status,
  onPress,
  mapShow,
  rideDetail,
  showIcons = false,
  onMessagePress,
  onCallPress,
  showDetail,
  setProPic,
  // profilePicture,
  //TexiDetail
}) => {
  const {
    bgFullStyle,
    textColorStyle,
    viewRTLStyle,
    textRTLStyle,
    isDark,
    t,
    currPrice,
    currSymbol,
  } = useValues();

  const mapRef = useRef<any>(null);
  const [inputFields, setInputFields] = useState<string[]>([]);
  const [statusBackgroundColor, setStatusBackgroundColor] = useState<any>();
  const [rating, setRating] = useState<any>(0);
  const [pickUpLocationName, setPickUpLocationName] = useState<any>();
  const [dropOffLocationName, setDropOffLocationName] = useState<any>();

  const [detail, setDetail] = useState();
  const { isConnected, lastMessage, sendMessage } = useWebSocket();
  const { googleApiKey } = useGoogleApiKey();
  useEffect(() => {
    const fetchLocations = async () => {
      // console.info('Final Data');
      // console.info(lastMessage);
      if (isConnected) {
        if (lastMessage.type === 'DRIVER_FOUND') {
          const pickUp = await reverseGeocode(
            lastMessage?.pickupLocationNode.latitude,
            lastMessage?.pickupLocationNode.longitude,
          );
          const dropOff = await reverseGeocode(
            lastMessage?.dropoffLocation.latitude,
            lastMessage?.dropoffLocation.longitude,
          );
          setPickUpLocationName(pickUp);
          setDropOffLocationName(dropOff);
        }
      }
    };

    fetchLocations();
  }, []);
  useEffect(() => {
    if (rideDetail) {
      if (typeof rideDetail == 'object') {
        setDetail(rideDetail)
        setRating(rideDetail?.tripRating);

      }
      else {
        const tempDetail = JSON.parse(rideDetail)
        setDetail(tempDetail)
        setRating(tempDetail?.tripRating);

      }


    }
  }, [rideDetail])
  const getCarImage = () => {
    const id = detail?.fareEstimationPrice?.id;
    switch (id) {
      case 30:
        return Images.car1;
      case 31:
        return Images.car2;
      case 32:
        return Images.car3;
      case 33:
        return Images.car3;
      default:
        return Images.car3;
    }
  };

  const reverseGeocode = async (latitude: number, longitude: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }

    return `Lat: ${latitude}, Lon: ${longitude}`;
  };
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  const customMapStyle = isDark ? darkMapStyle : lightMapStyle;
  useEffect(() => {
    const fetchProfilePicture = async () => {
      try {
        const profilePic = detail?.driverDetail?.driver_photo;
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
            setProPic(`data:image/${mimeType};base64,${base64String}`);
          } else {
            throw new Error('No response data received.');
          }
        }
      } catch (err) {
        console.error(err);
      }
      //
    };
    fetchProfilePicture();
    const statusColor = detail?.tripInfo?.status;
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
  }, [detail]);

  const driverName = detail?.driverDetail?.driver_name || '';

  let firstName = driverName;
  let lastName = '';

  if (driverName.includes(' ')) {
    const nameParts = driverName.split(' ');
    firstName = nameParts[0];
    lastName = nameParts.slice(1).join(' ');
  }

  if (firstName.length > 9) {
    lastName = `${firstName.slice(9)} ${lastName}`.trim();
    firstName = firstName.slice(0, 9);
  }

  if (lastName.length > 9) {
    lastName = `${firstName.slice(firstName.length)} ${lastName}`.trim();
    firstName = firstName.slice(0, firstName.length);
  }

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDark ? color.bgDark : color.whiteColor },
      ]}
      activeOpacity={0.9}>
      <View
        style={[
          styles.rideInfoContainer,
          { backgroundColor: isDark ? color.bgDark : color.whiteColor },
        ]}>
        {/* <Image source={Images.Car_Bg} style={styles.bgImage} /> */}
        <TouchableOpacity onPress={onPress}>
          <View
            style={[
              styles.profileInfoContainer,
              { flexDirection: viewRTLStyle },
            ]}>
            <View style={{ position: 'relative' }}>
              <Image
                style={styles.profileImage}
                source={
                  profilePicture ? { uri: profilePicture } : Images.profileUser
                }
              />

              <View
                style={[
                  styles.statusIndicator,
                  { backgroundColor: statusBackgroundColor || null },
                ]}
              />
            </View>

            <View style={styles.profileTextContainer}>
              <Text
                style={[
                  styles.profileName,
                  { color: isDark ? color.whiteColor : color.blackColor },
                ]}>
                {firstName}
                {lastName ? ` ${lastName}` : ''}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Entypo name="star" size={20} color={color.Golden} />
                <Text
                  style={{
                    color: color.darkGrey1,
                    alignSelf: 'center',
                    marginLeft: 4,
                  }}>
                  {rating?.total?.toFixed(1)}
                </Text>
                <Text
                  style={{
                    color: color.darkGrey1,
                    alignSelf: 'center',
                    marginLeft: 4,
                  }}>
                  {`(${rating?.totalCount})`}
                </Text>
              </View>
            </View>

            <View style={styles.iconContainer}>
              <TouchableOpacity onPress={onCallPress}>
                <FontAwesome5Icon
                  name="phone-alt"
                  size={20}
                  color={color.red}
                />
              </TouchableOpacity>
              <View style={[styles.verticalLine]} />
              <TouchableOpacity onPress={onMessagePress}>
                <Entypo name="chat" size={20} color={color.red} />
              </TouchableOpacity>
            </View>
            {/* )} */}
          </View>
        </TouchableOpacity>
        <View style={[{ top: 4 }]}>
          <SolidLine color={color.darkGrey} />
        </View>

        <View style={{ width: '100%', height: windowHeight(10) }} />

        <View
          style={{
            flexDirection: viewRTLStyle,
            height: windowHeight(50),
            top: 15,
          }}>
          <Image
            style={[styles.tripImage]}
            source={
              getCarImage()
            }
          />
          <View style={[external.fd_row, external.js_space, {}]}>
            <View style={styles.tripTextContainer}>
              <Text
                style={[
                  {
                    color: isDark ? color.lightGray : color.lightRed,
                    textAlign: textRTLStyle,
                    fontSize: fontSizes.FONT16,
                  },
                ]}>
                {detail?.driverDetail?.vehicle_model}
              </Text>

              <Text
                style={[
                  {
                    color: isDark ? color.lightGray : color.lightRed,
                    textAlign: textRTLStyle,
                    fontSize: fontSizes.FONT16,
                    fontWeight: 500,
                  },
                ]}>
                {detail?.driverDetail?.vehicle_plate}
              </Text>
            </View>
            <View style={[{ left: windowWidth(50), width: windowWidth(120) }]}>
              <View style={[external.fd_row]}>
                <Text
                  style={[
                    styles.tripCostText,
                    {
                      color: isDark ? color.lightGray : color.red,
                      fontSize: fontSizes.FONT16,
                      fontWeight: '600',
                    },
                  ]}>
                  ETB {detail?.fareEstimationPrice?.estimate}
                </Text>
              </View>
              {detail?.estimated_distance && (
                <View style={{ flexDirection: 'row', display: 'flex' }}>
                  <Text style={[styles.tripCostText, { color: color.red }]}>
                    Arrive in
                    {/* {detail?.estimated_distance?.pickupToDropDurationValue} */}
                  </Text>
                  <CountdownTimer
                    initialMinutes={
                      detail?.estimated_distance?.pickupToDropDurationValue
                    }
                  />
                </View>
              )}
            </View>
          </View>
        </View>

        {mapShow && (
          <MapView
            ref={mapRef}
            provider={PROVIDER_GOOGLE}
            style={styles.mapContainer}
            customMapStyle={customMapStyle}
            initialRegion={{
              latitude: 8.9778,
              longitude: 38.7993,
              latitudeDelta: 1.1,
              longitudeDelta: 1.2,
            }}
            rotateEnabled={false}>
            <Marker
              title={'Start'}
              coordinate={{
                latitude: detail?.location.pickupLocationNode.latitude,
                longitude: detail?.location.pickupLocationNode.longitude,
              }}
            />
            <Marker
              title={'End'}
              coordinate={{
                latitude: detail?.dropGPSLocation.latitude,
                longitude: detail?.dropGPSLocation.longitude,
              }}
            />
          </MapView>
        )}

        <LocationDetails
          pickUpLocationName={
            detail?.location?.pickupLocationNode?.description
          }
          dropOffLocationName={
            detail?.location?.dropOffLocation?.description
          }
        />
      </View>
    </TouchableOpacity>
  );
};

export default RideContainer;
