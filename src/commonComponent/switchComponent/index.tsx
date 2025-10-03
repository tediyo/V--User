import React, { memo } from 'react';
import { View } from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import { styles } from './style.css';
import { useValues } from '../../../App';
import appColors from '../../themes/appColors';

const SwitchComponent = ({ Enable, onPress }) => {
  const { isDark } = useValues();
  const backgroundColorOn = isDark
    ? appColors.buttonBg
    : appColors.primaryText;
  const backgroundColorOff = isDark ? appColors.lightGray : appColors.whiteColor;
  return (
    <View>
      <SwitchToggle
        circleColorOff={appColors.regularText}
        circleColorOn={appColors.primaryGray}
        backgroundColorOn={backgroundColorOn}
        backgroundColorOff={backgroundColorOff}
        switchOn={Enable}
        onPress={onPress}
        circleStyle={styles.circle}
        containerStyle={styles.container}
      />
    </View>
  );
};

export default memo(SwitchComponent);
