import React, {FC, useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import {commonStyles} from '../../styles/commonStyle';
import {external} from '../../styles/externalStyle';
import IconBackground from '../iconBackground';
import {Chat, Notification, Wallet} from '../../utils/icons';
import {HeaderTabProps} from './types';
import {useValues} from '../../../App';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import color from '../../themes/appColors';
import {fontSizes, windowHeight} from '../../themes/appConstant';
import CircleButton from '../circleButton';
import Images from '../../utils/images';
import Ionicons from 'react-native-vector-icons/Ionicons';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const HeaderTab: FC<HeaderTabProps> = ({tabName}) => {
  const {
    bgFullStyle,
    textColorStyle,
    linearColorStyleTwo,
    iconColorStyle,
    viewRTLStyle,
    textRTLStyle,
    isDark,
  } = useValues();

  const {navigate} = useNavigation<ProfileScreenProps>();
  const {goBack} = useNavigation<ProfileScreenProps>();

  return (
    <>
      <CircleButton
        onPress={goBack}
        color={isDark ? color.darkGrey1 : color.whiteColor}
        IconComponent={() => (
          <Ionicons name="arrow-back" size={30} color={color.blackColor} />
        )}
        size={50}
        style={{
          marginLeft: 25,
          marginTop: 50,
          position: 'absolute',
          zIndex: 2,
        }}
      />
      <View
        style={[
          external.fd_row,
          external.ai_center,

          {
            flexDirection: viewRTLStyle,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <Text
          style={[
            commonStyles.mediumText23,
            {color: isDark ? color.whiteColor : color.blackColor},
            {
              textAlign: 'center',
              fontSize: fontSizes.FONT28,
              top: windowHeight(-30),
            },
          ]}>
          {tabName}
        </Text>
        {/* <View style={[external.mh_10]}>

       <IconBackground
          icon={<Notification colors={iconColorStyle} />}
          backgroundColor={linearColorStyleTwo}
          borderColor={bgFullStyle}
          onPress={() => navigate('EmptyNotification')}
        />
      </View> */}
        {/* <IconBackground
        icon={<Chat color={iconColorStyle} />}
        backgroundColor={linearColorStyleTwo}
        borderColor={bgFullStyle}
        onPress={() => navigate('ChatScreen')}
      /> */}
        {/* <IconBackground
        icon={<Wallet colors={iconColorStyle} />}
        backgroundColor={linearColorStyleTwo}
        borderColor={bgFullStyle}
      /> */}
      </View>
    </>
  );
};

export default HeaderTab;
