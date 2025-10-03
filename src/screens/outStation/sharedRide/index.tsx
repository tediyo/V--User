import { Text, View } from 'react-native';
import React from 'react';
import OutStationDetails from '../../../components/outStationDetails';
import { external } from '../../../styles/externalStyle';
import { commonStyles } from '../../../styles/commonStyle';
import { styles } from './styles';
import { useValues } from '../../../../App';

const SharedRide: React.FC = () => {
  const { t } = useValues();

  return (
    <View>
      <View style={styles.container}>
        <Text
          style={[
            external.ti_center,
            external.pv_10,
            external.ph_30,
            commonStyles.mediumTextBlack12,
          ]}>
          {t('home.minPrice')}
        </Text>
      </View>
      <OutStationDetails />
    </View>
  );
};

export default SharedRide;
