import { Text, View } from 'react-native';
import React from 'react';
import { external } from '../../styles/externalStyle';
import { commonStyles } from '../../styles/commonStyle';
import { useValues } from '../../../App';
import { styles } from './styles';

const MinimumPrice: React.FC = () => {
  const { textColorStyle, bgContainer, t } = useValues();

  return (
    <View style={[styles.container, { backgroundColor: bgContainer }]}>
      <Text
        style={[
          external.ti_center,
          external.pv_10,
          external.ph_30,
          commonStyles.mediumTextBlack12,
          { color: textColorStyle },
        ]}>
        {t('home.minPrice')}
      </Text>
    </View>
  );
};

export default MinimumPrice;
