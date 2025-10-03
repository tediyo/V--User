import React from 'react';
import { View } from 'react-native';
import ProgressBarAnimated from 'react-native-progress-bar-animated';
import { windowWidth } from '../../themes/appConstant';
import color from '../../themes/appColors';

const ProgressBar: React.FC = ({ value }) => {
  return (
    <View>
      <ProgressBarAnimated
        width={windowWidth(600)}
        value={value}
        backgroundColorOnComplete={color.buttonBg}
        backgroundColor={color.buttonBg}
        height={7}
        borderRadius={0}
      />
    </View>
  );
};

export default ProgressBar;
