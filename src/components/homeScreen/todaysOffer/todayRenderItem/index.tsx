import { Image, ImageBackground, Text, View } from 'react-native';
import React from 'react';
import { styles } from '../styles';
import Images from '../../../../utils/images';
import { windowHeight, windowWidth } from '../../../../themes/appConstant';
import { external } from '../../../../styles/externalStyle';
import { commonStyles } from '../../../../styles/commonStyle';
import { MiniTaxi } from '../../../../assets/icons/miniTaxi';
import { Person } from '../../../../assets/icons/person';
import { useValues } from '../../../../../App';
import { todayItemProp } from './types';

const TodayRenderItem: React.FC = ({ item }: todayItemProp) => {
  const {
    isDark,
    textColorStyle,
    imageRTLStyle,
    textRTLStyle,
    isRTL,
    viewRTLStyle,
    t
  } = useValues();
  const bgImage = isDark ? Images.offerBgDark : Images.offerBg;

  return (
    <View>
      <ImageBackground
        resizeMode="stretch"
        style={[styles.imageBackground, { transform: [{ scale: imageRTLStyle }] }]}
        source={bgImage}>
        <View style={[external.pt_15, { transform: [{ scale: imageRTLStyle }] }]}>
          <View style={[external.ph_20]}>
            <View
              style={[
                external.fd_row,
                external.ai_center,
                { flexDirection: viewRTLStyle },
              ]}>
              <Image
                style={{ width: windowWidth(30), height: windowHeight(19) }}
                source={Images.user}
              />
              <Text
                style={[
                  commonStyles.mediumTextBlack12,
                  external.mh_5,
                  { color: textColorStyle },
                ]}>
                {t(item.name)}
              </Text>
            </View>
            <Text
              style={[
                commonStyles.regularText,
                external.pt_10,
                { textAlign: textRTLStyle },
              ]}>
              {t(item.title)}
            </Text>
            <View
              style={[
                external.fd_row,
                external.ai_center,
                external.mt_5,
                { flexDirection: viewRTLStyle },
              ]}>
              <View>
                <MiniTaxi />
              </View>
              <Text style={[styles.miniSedanCar, { color: textColorStyle }]}>
                {t('home.carType')}
              </Text>
              <View style={styles.verticleLine} />
              <Person />
              <Text style={[styles.fourPerson, { color: textColorStyle }]}>
                {t('home.person')}
              </Text>
            </View>

            {isRTL ? (
              <View style={{ alignSelf: 'flex-end', width: '80%' }}>
                <View style={styles.dashedLine} />
              </View>
            ) : (
              <View style={styles.notDashLine} />
            )}
            <View
              style={[
                external.fd_row,
                external.ai_center,
                { flexDirection: viewRTLStyle },
              ]}>
              <Text style={[commonStyles.regularText]}>{t(item.valid)}</Text>
              <Text style={[commonStyles.regularText]}>:</Text>
              <Text style={[commonStyles.regularText]}>{t(item.date)}</Text>
            </View>
          </View>
          <Text
            style={[
              styles.rotatedText,
              { textAlign: textRTLStyle },
              { alignSelf: isRTL ? 'flex-start' : 'flex-end' },
            ]}>
            {t(item.discount)}
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default TodayRenderItem;
