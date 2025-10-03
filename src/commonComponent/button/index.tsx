import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { commonStyles } from '../../styles/commonStyle';
import { styles } from './styles';
import { ButtonProps } from './types';
import color from '../../themes/appColors';
import { fontSizes, windowHeight } from '../../themes/appConstant';
import Images from '../../utils/images';

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  width,
  backgroundColor,
  textColor,
  borderColor,
  fontSize,
  height,
  borderRadius,
  style,
  fontWeight,
  image,
  borderWidth,
}) => {
  const widthNumber = width || '100%';
  return (
    <TouchableOpacity
      style={[
        style,
        styles.container,
        {
          width: widthNumber,
          backgroundColor: backgroundColor || color.red,
          borderColor: borderColor || '',
          borderRadius: borderRadius || 6,
          borderWidth: borderWidth || 0,

          height: height || windowHeight(35),
          margin: 5
        },
      ]}
      onPress={onPress}>
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
        {image && <Image source={image} style={{ height: 26, width: 26, marginRight: 5 }} />}
        <Text
          style={[
            commonStyles.buttonText,
            {
              color: textColor || color.whiteColor,
              fontSize: fontSize || fontSizes.FONT23,
              fontWeight: fontWeight
            },
          ]}>
          {title}
        </Text>

      </View>

    </TouchableOpacity>

  );
};

export default Button;
