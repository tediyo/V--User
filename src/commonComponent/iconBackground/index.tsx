import { Pressable, View } from 'react-native';
import React from 'react';
import styles from './style';
import { windowHeight } from '../../themes/appConstant';
import { IconBgPropType } from './type';
import color from '../../themes/appColors';

const IconBackground: React.FC<IconBgPropType> = ({
  onPress,
  icon,
  height,
  backgroundColor,
  borderColor,
}) => {
  return (
    <Pressable onPress={onPress} style={[{ height: height || windowHeight(30) }]}>
      <View
        style={[
          styles.container,
          { backgroundColor: backgroundColor || color.iconBg },
          { borderColor: borderColor || color.whiteColor },
        ]}>
        {icon}
      </View>
    </Pressable>
  );
};

export default IconBackground;
