import {Pressable, Text, View} from 'react-native';
import React from 'react';
import {styles} from '../messageContainer/styles';
import {external} from '../../../styles/externalStyle';
import {commonStyles} from '../../../styles/commonStyle';
import {useValues} from '../../../../App';
import color from '../../../themes/appColors';

const MessageItem: React.FC = ({item}) => {
  const {isDark, linearColorStyle, textColorStyle, textRTLStyle, viewRTLStyle} =
    useValues();
  return (
    <View
      style={[
        styles.container,
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
        {borderColor: linearColorStyle, flexDirection: viewRTLStyle},
      ]}>
      <View
        style={[
          styles.viewText,
          {
            backgroundColor: isDark ? color.greenColor : color.whiteColor,
            flex: 1,
          },
        ]}>
        {item.icon}
      </View>
      <View style={[external.ph_10, {flex: 10}]}>
        <Text
          style={[
            styles.titleText,
            {
              color: isDark ? color.whiteColor : color.blackColor,
              textAlign: textRTLStyle,
              paddingRight: 4,
            },
          ]}>
          {item.title}
        </Text>
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[
            styles.subTitleText,
            {
              color: isDark ? color.lightgrey2 : color.darkBorder,
              textAlign: textRTLStyle,
              paddingRight: 4,
            },
          ]}>
          {item.subtitle}
        </Text>
        <Text
          style={[
            commonStyles.regularText,
            external.pt_5,
            {textAlign: textRTLStyle},
          ]}>
          {item.time}
        </Text>
      </View>
    </View>
  );
};

export default MessageItem;
