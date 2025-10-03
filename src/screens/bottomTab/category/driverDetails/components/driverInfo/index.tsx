import { Image, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Images from '../../../../../../utils/images';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { driverDetailsData } from '../../../../../../data/driverDetails';
import { styles } from './style';
import { useValues } from '../../../../../../../App';
import { Car } from '../../../../../../utils/icons';
import color from '../../../../../../themes/appColors';
import fonts from '../../../../../../themes/appFonts';
import { fontSizes, windowWidth } from '../../../../../../themes/appConstant';
import api from '../../../../../../api/axiosAPI';
import { Buffer } from 'buffer';
import SolidLine from '../../../../../../commonComponent/solidLine';
import { FlatList } from 'react-native-gesture-handler';
import { external } from '../../../../../../styles/externalStyle';
import CircleButton from '../../../../../../commonComponent/circleButton';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../../../navigation/types';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface DriverInfoProps {
  driverDetail: any;
  proPic : any;
}
type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;
const DriverInfo: React.FC<DriverInfoProps> = ({ driverDetail, proPic }) => {
  const {
    textRTLStyle,
    viewRTLStyle,
    textColorStyle,
    linearColorStyle,
    bgContainer,
    t,
  } = useValues();
  const { goBack } = useNavigation<ProfileScreenProps>();

  const detail = { driverDetail };
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const getCarImage = () => {
    const id = JSON.parse(detail?.driverDetail)?.driverDetail?.fareEstimationPrice?.id;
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

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const driverPhotoUrl = JSON.parse(detail?.driverDetail)?.driverDetail?.driver_photo;

        if (!driverPhotoUrl) {
          throw new Error('No photo URL provided.');
        }

        const photoFileName = driverPhotoUrl.split('/').pop().split('"')[0];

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
      } catch (error) {
        console.error('Error fetching driver photo: ', error);
      }
    };

    if (JSON.parse(detail?.driverDetail)?.driverDetail?.driver_photo) {
      fetchImage();
    }
  }, []);

  const driverRules = JSON.parse(detail?.driverDetail)?.driverDetail?.detail
    ?.driver_rules || [
      'No smoking in the car',
      'Wear seatbelt at all times',
      'No eating or drinking',
      'Keep the car clean',
    ];
  const vehicleColor =
    JSON.parse(detail?.driverDetail)?.driverDetail?.vehicle_color_code ||
    color.blackColor;
  return (
    <View style={styles.container}>
      <View style={[styles.profileContainer, { backgroundColor: bgContainer }]}>

        <Image
          style={styles.profileImage}
          source={proPic ? { uri: proPic } : Images.profileUser}
        />
        <View style={styles.profileName}>
          <Text
            style={[
              {
                color: color.blackColor,
                fontFamily: fonts.extraBold,
                fontSize: fontSizes.FONT24,
                fontWeight: '900',
              },
            ]}>
            {JSON.parse(detail?.driverDetail)?.driverDetail?.driver_name}
          </Text>
        </View>
        <View style={styles.detailItem}>
          {/* <View style={styles.detailTextContainer}>
            <View>
              <Text style={styles.detailNumber}>
                {JSON.parse(detail?.driverDetail)?.driverDetail?.rideJSON.parse(detail?.driverDetail)?.driverDetail?.tripRating?.total_trip}
              </Text>
              <Text style={commonStyles.regularText}>Total trip</Text>
            </View>
          </View> */}

          {/* <View style={styles.detailTextContainer}>
            <View>
              <Text style={styles.detailNumber}>
                {JSON.parse(detail?.driverDetail)?.driverDetail?.driver_rate?.rate}
              </Text>
              <Text style={commonStyles.regularText}>Rating</Text>
            </View>
          </View>
          <View style={styles.detailTextContainer}>
            <View>
              <Text style={styles.detailNumber}>
                {
                  JSON.parse(detail?.driverDetail)?.driverDetail?.driver_rate?.numberOfRater
                }
              </Text>
              <Text style={commonStyles.regularText}>Rated By</Text>
            </View>
          </View> */}
        </View>
        <View
          style={[
            styles.vehicleContainer,
            { flexDirection: viewRTLStyle, backgroundColor: color.whiteColor },
          ]}>
          <View>
            <View style={[external.fd_row]}>
              <View
                style={[styles.colorCircle, { backgroundColor: vehicleColor }]}
              />
              <Text
                style={[
                  styles.vehicleText,
                  { textAlign: textRTLStyle, color: color.blackColor },
                ]}>
                {JSON.parse(detail?.driverDetail)?.driverDetail?.vehicle_model}
              </Text>
            </View>
            <View style={{ flexDirection: viewRTLStyle }}>
              <Text
                style={[
                  styles.vehicleNumber,
                  { textAlign: textRTLStyle, color: color.blackColor },
                ]}>
                {JSON.parse(detail?.driverDetail)?.driverDetail?.vehicle_plate}
              </Text>
              <View style={{ marginVertical: 2, marginHorizontal: 3 }}>
                {/* <Car colors='gray' /> */}
              </View>
            </View>
          </View>
          <Image style={styles.imgStyle} source={getCarImage()} />
        </View>
        <SolidLine />
        <View>
          <Text style={[commonStyles.mediumText23, { textAlign: textRTLStyle }]}>
            {'Driver Rules '}
          </Text>
          <FlatList
            data={driverRules}
            renderItem={({ item }) => (
              <Text
                style={[
                  {
                    color: color.blackColor,
                    marginVertical: 10,
                    paddingHorizontal: windowWidth(20),
                    fontSize: fontSizes.FONT18,
                  },
                ]}>
                • {'   '}
                {item}
              </Text>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      </View>
    </View>
  );
};

export default DriverInfo;
