import { Image, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { external } from '../../../styles/externalStyle';
import { styles } from '../style';
import { commonStyles } from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import Button from '../../../commonComponent/button/index';
import ProgressBar from '../../../commonComponent/progressBar/index';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useNavigation, } from '@react-navigation/native';
import { useValues } from '../../../../App';
import { Star, Clock, FillClock } from '../../../utils/icons/index';


type OutStationProps = NativeStackNavigationProp<RootStackParamList>;

const CancelRender: React.FC = ({ item, value }) => {
  const { navigate } = useNavigation<OutStationProps>();
  const { linearColorStyle, bgFullStyle, textColorStyle, viewRTLStyle, textRTLStyle, t, currPrice, currSymbol } = useValues();

  return (
    <View>
      <View style={[styles.container, { backgroundColor: bgFullStyle }]}>
        <ProgressBar value={40} />
        <View style={[external.ph_10]}>
          <TouchableOpacity onPress={() => navigate('DriverDetails')}>
            <View style={[external.ai_center, external.mt_15, { flexDirection: viewRTLStyle }]}>
              <Image style={styles.img} source={item.img} />
              <Text style={[styles.titleText, { color: textColorStyle, textAlign: textRTLStyle }]}>{t(item.title)}</Text>
              <Text style={[commonStyles.mediumTextBlack12, { color: color.buttonBg }]}>{currSymbol}{currPrice * item.price}</Text>
            </View>
            <View style={[external.mt_3, external.js_space, { flexDirection: viewRTLStyle }]}>
              <Text
                style={[commonStyles.regularText, { color: textColorStyle }]}>
                {t(item.subtitle)}
              </Text>
              {value ? (
                <View style={external.fd_row}>
                  <FillClock />
                  <Text style={commonStyles.regularText}>{t(item.date)}</Text>
                </View>
              ) : (
                <Text style={commonStyles.regularText}>{t(item.min)}</Text>
              )}
            </View>
          </TouchableOpacity>
          <View style={[external.mv_5, { flexDirection: viewRTLStyle, justifyContent: 'space-between' }]}>
            <View style={{ flexDirection: 'row', }}>
              <View style={styles.rating}>
                <Star />
              </View>
              <Text style={[commonStyles.regularText, { color: textColorStyle }]}>{item.rating}</Text>
              <Text style={[styles.totalRating, { textAlign: textRTLStyle }]}>{item.totalRating}</Text>
            </View>
            {!value && <Text style={[commonStyles.regularText]}>{t(item.km)}</Text>}
          </View>
          <View style={[external.mt_3, external.js_space, { flexDirection: viewRTLStyle }]}>
            <Button
              title={t('common.skip')}
              width={'48%'}
              backgroundColor={linearColorStyle}
              textColor={textColorStyle}
              onPress={() => navigate('RideActive')}

            />
            <Button
              title={t('common.accept')}
              width={'48%'}
              backgroundColor={color.buttonBg}
              onPress={() => navigate('RideActive')}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default CancelRender;
