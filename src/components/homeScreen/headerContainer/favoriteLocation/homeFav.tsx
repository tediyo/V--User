import {Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import {external} from '../../../../styles/externalStyle';
import {favData} from './data';
import {fontSizes} from '../../../../themes/appConstant';
import {commonStyles} from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import {styles} from './style';
import {useValues} from '../../../../../App';

const FavoriteLocation = () => {
  const {viewRTLStyle} = useValues();
  return (
    <View
      style={[
        external.fd_row,
        external.as_center,
        external.mt_10,
        // external.mb_25,
        {flexDirection: viewRTLStyle},
      ]}>
      {favData.map(item => {
        return (
          <TouchableOpacity
            style={[
              styles.container,
              {backgroundColor: color.iconBg, borderColor: color.categoryTitle},
            ]}>
            <View style={[external.mh_5]}>{item.icon}</View>
            <Text
              style={[
                commonStyles.mediumTextBlack,
                {color: color.whiteColor, fontSize: fontSizes.FONT16},
              ]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default FavoriteLocation;
