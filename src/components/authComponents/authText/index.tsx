import {Image, Text, View} from 'react-native';
import React from 'react';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import {AuthTextProps} from './types';
import images from '../../../utils/images';
import styles from './styles';
import {useValues} from '../../../../App';
import color from '../../../themes/appColors';
import {windowHeight, windowWidth} from '../../../themes/appConstant';

const AuthText: React.FC<AuthTextProps> = ({
  title,
  subtitle,
  paddingLeft,
  paddingTop,
}) => {
  const {textColorStyle, isDark, textRTLStyle} = useValues();

  return (
    <View style={{position: 'relative'}}>
      <View
        style={[
          styles.container,
          {paddingLeft: paddingLeft || 0},
          {paddingTop: paddingTop || 0},
        ]}>
        {/* <Image style={styles.transformLine} source={images.line} /> */}
        <Text
          style={[
            styles.title,
            {color: isDark ? color.lightGray : color.blackColor},
          ]}>
          {title}
        </Text>
        <Text style={[styles.subtitle]}>{subtitle}</Text>
      </View>
    </View>
  );
};

export default AuthText;
