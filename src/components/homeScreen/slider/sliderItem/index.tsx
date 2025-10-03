import React from 'react';
import { View, ImageBackground, Text } from 'react-native';
import { external } from '../../../../styles/externalStyle';
import { RightArrow } from '../../../../utils/icons';
import { styles } from './styles';
import { OfferItemType } from './types';
import color from '../../../../themes/appColors';
import { useValues } from '../../../../../App';

const OfferItem: React.FC<OfferItemType> = ({ item }) => {
  const { t } = useValues();
  return (
    <View style={[external.mh_10, external.mh_15]}>
      <ImageBackground resizeMode="contain" style={styles.img} source={item.img}>
        <View style={[external.mh_20, external.mt_25]}>
          <Text style={[styles.readyText, { color: item.color }]}>{t('home.ready')}</Text>
          <Text
            style={[
              styles.textContainer,
              { color: item.id === 1 ? color.regularText : color.sliderColor },
            ]}>
            {t('home.subTitle')}
          </Text>
          <View style={[external.mt_23]}>
            <RightArrow iconColor={item.color} />
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}


export default OfferItem;
