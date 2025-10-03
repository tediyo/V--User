import {Image, Text, View} from 'react-native';
import React from 'react';
import {commonStyles} from '../../../../../../styles/commonStyle';
import {external} from '../../../../../../styles/externalStyle';
import {driverReviewData} from '../../../../../../data/driverDetails';
import Images from '../../../../../../utils/images';
import {styles} from './style';
import {useValues} from '../../../../../../../App';
import {Star} from '../../../../../../utils/icons';
import color from '../../../../../../themes/appColors';

const ReviewContainer: React.FC = () => {
  const {textRTLStyle, viewRTLStyle, bgContainer, textColorStyle, t} =
    useValues();
  return (
    <View>
      <Text
        style={[
          commonStyles.mediumText23,
          external.mt_10,
          {textAlign: textRTLStyle},
        ]}>
        {'Reviews'}
      </Text>
      {driverReviewData.map((item, index) => (
        <View
          style={[styles.reviewItemContainer, {backgroundColor: bgContainer}]}
          key={index}>
          <View
            style={[styles.userInfoContainer, {flexDirection: viewRTLStyle}]}>
            <Image style={styles.userImage} source={Images.profileUser} />
            <Text
              style={[
                styles.userName,
                {textAlign: textRTLStyle, color: color.blackColor},
              ]}>
              {t(item.name)}
            </Text>
            <View style={{flexDirection: viewRTLStyle}}>
              <View style={{marginVertical: 2, marginHorizontal: 3}}>
                <Star />
              </View>
              <Text style={[styles.userRating, {textAlign: textRTLStyle}]}>
                {item.rating}
              </Text>
            </View>
          </View>
          <Text
            style={[
              styles.subTitle,
              {textAlign: textRTLStyle, color: color.blackColor},
            ]}>
            {t(item.subTitle)}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default ReviewContainer;
