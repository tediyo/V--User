import React, {useState} from 'react';
import {
  Alert,
  BackHandler,
  Pressable,
  Share,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {external} from '../../../../../../styles/externalStyle';
import {profileData} from '../../../../../../data/profileData';
import SolidLine from '../../../../../../commonComponent/solidLine/index';
import {windowHeight, windowWidth} from '../../../../../../themes/appConstant';
import {BackArrow, Delete, Logout} from '../../../../../../utils/icons';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {styles} from './style';
import {useValues} from '../../../../../../../App';
import color from '../../../../../../themes/appColors';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../../navigation/types';
import {clearAll, removeData} from '../../../../../../utils/asyncStorage';
import {useProfile} from '../../../../../../utils/profileContext';
import Images from '../../../../../../utils/images';
import AlertModal from '../../../../../../components/alertModal';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const ProfileContainer: React.FC = () => {
  const {
    textRTLStyle,
    viewRTLStyle,
    bgFullStyle,
    textColorStyle,
    linearColorStyle,
    imageRTLStyle,
    t,
    bgContainer,
    isDark,
  } = useValues();
  const {navigate} = useNavigation<ProfileScreenProps>();
  const {updateProfilePicture} = useProfile();
  const navigation = useNavigation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleLogout = async () => {
    try {
      await clearAll();
      await new Promise(resolve => setTimeout(resolve, 500));
      updateProfilePicture(Images.profileUser);

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: 'SignIn'}],
        }),
      );
    } catch (error) {
      console.error('Logout failed: ', error);
    }
  };

  const shareApp = async () => {
    try {
      const result = await Share.share({
        message:
          'Check out this awesome app: Via Ride! Download it from https://play.google.com/store/apps/details?id=com.walletbir.customer.',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          //console.log('Shared with activity type: ', result.activityType);
        } else {
          //console.log('App successfully shared!');
        }
      } else if (result.action === Share.dismissedAction) {
        //console.log('Share dismissed');
      }
    } catch (error) {
      setAlertMessage('Something went wrong while sharing the app.');
      setShowAlert(true);
    }
  };

  const handleItemPress = (action?: () => void, screenName?: string) => {
    if (action) {
      action();
    } else if (screenName) {
      navigate(screenName as any);
    }
  };

  return (
    <View>
      {profileData.map((section, index) => (
        <View style={{marginVertical: windowHeight(13)}}>
          <Text
            style={[
              styles.sectionTitle,
              {color: color.blackColor},
              {textAlign: textRTLStyle},
            ]}>
            {t(section.title)}
          </Text>
          <View
            key={index}
            style={[
              styles.container,
              {
                backgroundColor: color.whiteColor,
                elevation: 4,
                borderLeftWidth: windowHeight(1),
                borderRightWidth: windowHeight(1),
                borderColor: color.blackColor,
              },
            ]}>
            {section.data.map((item, itemIndex) => (
              <Pressable
                onPress={() => handleItemPress(item.action, item.screenName)}>
                {/* onPress={() => navigate(item.screenName as any)}> */}
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    },
                  ]}>
                  <Text style={[styles.titleText, {textAlign: textRTLStyle}]}>
                    {t(item.title)}
                  </Text>
                  <View style={{transform: [{scale: imageRTLStyle}]}}>
                    <BackArrow
                      colors={color.lightRed}
                      width={windowWidth(25)}
                      height={windowHeight(30)}
                    />
                  </View>
                </View>
                {itemIndex !== section.data.length - 1 && (
                  <View style={styles.lineHeight}>
                    <SolidLine color={color.blackColor} />
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        </View>
      ))}
      <View>
        <Text style={styles.alertTitle}>Account</Text>
      </View>
      <View
        style={[
          {
            backgroundColor: color.whiteColor,
            elevation: 4,
            borderLeftWidth: windowWidth(1),
            borderRightWidth: windowWidth(1),
            borderColor: color.blackColor,
          },
          styles.alertManu,
        ]}>
        <TouchableOpacity
          style={[styles.listView, {flexDirection: viewRTLStyle}]}
          onPress={handleLogout}>
          <Text style={styles.listTitle}>{t('settings.logout')}</Text>
        </TouchableOpacity>
        <View style={[styles.lineHeight, {paddingHorizontal: windowWidth(15)}]}>
          <SolidLine color={color.blackColor} />
        </View>
        <TouchableOpacity
          style={[styles.listView, {flexDirection: viewRTLStyle}]}>
          <Text style={styles.listTitle}>{t('settings.deleteAccount')}</Text>
        </TouchableOpacity>
      </View>
      <AlertModal
        showModal={showAlert}
        alertMessage={alertMessage}
        onPressOk={() => {
          setShowAlert(false);
        }}
      />
    </View>
  );
};
export default ProfileContainer;
