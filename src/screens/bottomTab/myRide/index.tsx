import {SafeAreaView, ScrollView, Text, View} from 'react-native';
import React from 'react';
import HeaderTab from '../../../commonComponent/headerTab';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import RideStatus from './rideStatus';
import {styles} from './styles';
import {useValues} from '../../../../App';
import {windowHeight} from '../../../themes/appConstant';
import {Dimensions} from 'react-native';
import color from '../../../themes/appColors';

const RideScreen: React.FC = () => {
  const {bgFullStyle, linearColorStyle, t, isDark} = useValues();
  return (
    <SafeAreaView
      style={[
        styles.safeAreaContainer,
        {
          backgroundColor: isDark ? color.bgDark : color.whiteColor,
          paddingTop: windowHeight(90),
        },
      ]}>
      <HeaderTab tabName={t("menu.History")} />
      <ScrollView
        contentContainerStyle={[external.Pb_80]}
        showsVerticalScrollIndicator={false}
        style={[
          commonStyles.flexContainer,
          {
            paddingTop: windowHeight(10),
            paddingBottom: windowHeight(30),
            marginVertical: windowHeight(5),
          },
          {backgroundColor: isDark ? color.bgDark : color.whiteColor},
        ]}>
        <RideStatus />
      </ScrollView>
    </SafeAreaView>
  );
};

export default RideScreen;
