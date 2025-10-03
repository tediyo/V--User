import {Image, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import color from '../../../../../../themes/appColors';
import Images from '../../../../../../utils/images';
import {commonStyles} from '../../../../../../styles/commonStyle';
import {external} from '../../../../../../styles/externalStyle';
import {fontSizes} from '../../../../../../themes/appConstant';
import {styles} from './style';
import {useValues} from '../../../../../../../App';
import {getData} from '../../../../../../utils/asyncStorage';
import {UserContainerProps} from './type';
import {useProfile} from '../../../../../../utils/profileContext';
import {useNavigation} from '@react-navigation/native';

const UserContainer: React.FC = () => {
  const {bgFullStyle, textColorStyle, viewRTLStyle, t, currPrice, currSymbol} =
    useValues();
  const {navigate} = useNavigation<UserContainerProps>();

  const [userName, setUserName] = useState<string | undefined>();
  const [userEmail, setUserEmail] = useState<string | undefined>();
  const [imageUri, setImageUri] = useState<any>(null);
  const {profilePicture, updateProfilePicture} = useProfile();

  useEffect(() => {
    const fetchUserData = async () => {
      const user: string | undefined = await getData('user');

      if (user) {
        const userData = JSON.parse(user);
        setUserName(userData.name);
        if (userData.email) {
          setUserEmail(userData.email);
        }
      }
      if (profilePicture) {
        setImageUri(profilePicture);
      }
    };
    fetchUserData();
  }, [updateProfilePicture, profilePicture]);

  // //console.log('imageUri in profileSetting: ', imageUri);

  return (
    <View style={[styles.container, {backgroundColor: color.whiteColor}]}>
      <View
        style={[
          external.fd_column,
          external.ai_center,
          {
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <Image
          style={styles.userImage}
          source={
            imageUri != null
              ? typeof imageUri == 'number'
                ? imageUri
                : {uri: imageUri}
              : Images.profileUser
          }
        />
        <View style={[styles.nameContainer]}>
          <Text style={[styles.nameStyle]}>{userName}</Text>
          <Text style={[styles.emailContainer]}>{userEmail}</Text>
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={50}
        onPress={() => navigate('WalletComponent')}
        style={[styles.walletContainer]}>
        <View style={[styles.innerWalletContainer, {elevation: 4}]}>
          <Text style={styles.walletBalance}>{t('settings.balance')}</Text>
          <Text style={[styles.walletBalanceValue]}>
            {currSymbol}
            {currPrice * 0}
          </Text>
        </View>
      </TouchableOpacity>
      {/* </View> */}
    </View>
  );
};

export default UserContainer;
