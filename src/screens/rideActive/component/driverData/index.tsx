import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useValues} from '../../../../../App';
import styles from '../../styles';
import {Star, StarFill} from '../../../../utils/icons/index';
import Images from '../../../../utils/images';
import color from '../../../../themes/appColors';
import {windowHeight} from '../../../../themes/appConstant';
import api from '../../../../api/axiosAPI';
import {useWebSocket} from '../../../../utils/webSocketContext';
import {Buffer} from 'buffer';
import Entypo from 'react-native-vector-icons/Entypo';
import Icon from 'react-native-vector-icons/EvilIcons';

interface driverDataProps {
  driverData: any;
}

const index: React.FC<driverDataProps> = ({driverData}) => {
  const {viewRTLStyle, textColorStyle, t, isDark} = useValues();
  const detail: any = {driverData};
  const [profilePicture, setProfilePicture] = useState<string | null>(
    detail?.driverDetail?.rideDetail?.driverDetail?.driver_photo,
  );
  useEffect(() => {
    const fetchProfilePicture = async () => {
      try {
        const profilePic = driverData?.driverDetail?.driver_photo;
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
          console.log(photoFileName);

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
            //  //console.log('Profile picture set successfully');
          } else {
            throw new Error('No response data received.');
          }
        }
      } catch (err) {
        console.log(err);
      }
      //
    };
    fetchProfilePicture();
  }, [driverData]);

  const driverName = driverData?.driverDetail?.driver_name || '';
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
  return (
    <TouchableOpacity
      style={{flexDirection: viewRTLStyle}}
      // onPress={driverData}
    >
      {profilePicture ? (
        <Image
          style={styles.userImage}
          source={profilePicture ? {uri: profilePicture} : Images.profileUser}
        />
      ) : (
        <Icon name="user" size={70} color={color.red} />
      )}

      <View style={styles.profileData}>
        <Text
          style={[
            styles.name,
            {
              color: isDark ? color.whiteColor : color.blackColor,
              fontWeight: 700,
              display: 'flex',
              flexDirection: 'row',
            },
          ]}>
          {firstName} {lastName}
        </Text>
        <View style={{flexDirection: 'column'}}>
          <View style={styles.star}>
            {/* <Star /> */}
            <Entypo name="star" size={20} color={color.Golden} />
            <View style={[{flexDirection: 'row', alignSelf: 'center'}]}>
              <Text style={[styles.rating]}>
                {driverData?.tripRating?.total.toFixed(1)}
              </Text>
              <Text style={[styles.rating]}>
                {`(${driverData?.tripRating?.totalCount})`}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default index;
