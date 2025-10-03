import { Text, View } from 'react-native';
import React from 'react';
import { external } from '../../../../../../styles/externalStyle';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { Location } from '../../../../../../utils/icons/index';
import { styles } from './styles';
import { useValues } from '../../../../../../../App';

const LocationTime: React.FC = () => {
  const { textColorStyle, bgContainer, t } = useValues();
  return (
    <View style={[external.fd_row, external.ai_center, external.js_space]}>
      <View style={[styles.container, { backgroundColor: bgContainer }]}>
        <Location />
        <Text style={[styles.textContainer, { color: textColorStyle }]}>
          900 Dufferin St, Toronto, ON M6H...
        </Text>
      </View>
      <View style={[styles.locationContainer, { backgroundColor: bgContainer }]}>
        <Location />
        <Text style={[commonStyles.mediumTextBlack12, external.ph_5, { color: textColorStyle }]}>{t('rentalRide.now')}</Text>
      </View>
    </View>
  );
};

export default LocationTime;
