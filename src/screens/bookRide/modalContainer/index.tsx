import { Image, Text, View } from 'react-native';
import React from 'react';
import { styles } from '../styles';
import { external } from '../../../styles/externalStyle';
import { commonStyles } from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import Images from '../../../utils/images';
import SolidLine from '../../../commonComponent/solidLine';
import { termsData } from '../../../data/termsData';
import { modalItemType } from './types';
import { useValues } from '../../../../App';
import { Clock, UserFill } from '../../../utils/icons/index'
import Button from '../../../commonComponent/button';
import { windowHeight } from '../../../themes/appConstant';

const ModalContainers: React.FC<modalItemType> = ({ onPress }) => {
  const { viewRTLStyle, textRTLStyle, textColorStyle, bgContainer, t, currPrice, currSymbol } = useValues();
  return (
    <View>
      <View style={{ backgroundColor: bgContainer }} >
        <View style={[styles.modalTitle, { flexDirection: viewRTLStyle, }]}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ color: color.primaryText }}>{t('myRide.teslaCar')}</Text>
            <View style={styles.verticalLine} />
            <UserFill />
            <Text style={{ color: color.primaryText }}>4</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.price}>{currSymbol}{currPrice * 50}</Text>
            <Text style={styles.priceCut}>{currSymbol}{currPrice * 56}</Text>
          </View>
        </View>
        <View style={{ marginTop: windowHeight(10) }}>
          <SolidLine />
        </View>
        <Image style={styles.carTwo} source={Images.carTwo} />
        <View>
          <View style={[styles.viewContainer, { flexDirection: viewRTLStyle }]}>
            <View style={styles.time}>
              <View style={styles.clock}>
                <Clock color={color.primaryText} />
              </View>
              <Text style={[styles.fiveMinAway, { color: textColorStyle }]}>{t('selectRide.time')}</Text>
            </View>
            <Text style={[styles.fourPmText, { color: textColorStyle }]}>{'\u2022'} 4:00PM</Text>
          </View>
          <Text style={[commonStyles.regularText, { textAlign: textRTLStyle }]}>
            {t('selectRide.subTitle')}
          </Text>
          <View style={{ marginTop: windowHeight(10) }}>
            <SolidLine />
          </View>
          <Text style={[styles.termsText, { color: textColorStyle, textAlign: textRTLStyle }]}>{t('selectRide.terms')}</Text>
          {termsData.map(item => {
            return (
              <View>
                <Text style={[commonStyles.regularText, external.mb_15, { textAlign: textRTLStyle }]}>
                  {'\u2022'} {t(item.title)}
                </Text>
              </View>
            );
          })}
        </View>
        <View style={[external.mv_10]}>
          <Button title={t('common.done')} onPress={onPress} />
        </View>
      </View>
    </View >
  );
};

export default ModalContainers;