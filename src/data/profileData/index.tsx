import React, {ReactNode} from 'react';
import {Share, Alert} from 'react-native';
import {
  AppPages,
  Bank,
  Chat,
  Location,
  ProfileSetting,
  PromoCode,
} from '../../utils/icons';
import {RootStackParamList} from '../../navigation/types';

const shareApp = async () => {
  try {
    const result = await Share.share({
      message:
        'Check out this awesome app: Via Ride! Download it from https://play.google.com/store/apps/details?id=com.walletbir.customer ',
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
    Alert.alert('Error', 'Something went wrong while sharing the app.');
  }
};

export const profileData: Array<{
  title: string;
  data: Array<{
    icon: ReactNode;
    title: string;
    screenName?: keyof RootStackParamList | string;
    action?: () => void;
  }>;
}> = [
  {
    title: 'settings.general',
    data: [
      {
        icon: <ProfileSetting />,
        title: 'settings.profileSettings',
        screenName: 'EditProfile',
      },
      {
        icon: <Location />,
        title: 'settings.savedLocation',
        screenName: 'SavedLocation',
      },
      {
        icon: <Location />,
        title: 'settings.favoriteLocation',
        screenName: 'EditFavoriteLocation',
      },
      {
        icon: <Location />,
        title: 'settings.promoCodeList',
        screenName: 'PromoCodeList',
      },
      // {
      //   icon: <Bank />,
      //   title: 'settings.bankDetails',
      //   screenName: 'BankDetail',
      // },
      // {
      //   icon: <PromoCode />,
      //   title: 'settings.promoCodeList',
      //   screenName: 'PromoCodeScreen',
      // },
    ],
  },

  {
    title: 'settings.appDetails',
    data: [
      // {
      //   icon: <AppPages />,
      //   title: 'settings.appPages',
      //   screenName: 'AppPageScreen',
      // },
      {
        icon: <Chat />,
        title: 'settings.shareApp',
        action: shareApp,
      },
      {
        icon: <Chat />,
        title: 'settings.chatSupport',
        screenName: 'ChatScreen',
      },
    ],
  },
];
