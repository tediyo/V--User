import { ScrollView, View } from 'react-native';
import React from 'react';
import { external } from '../../../../styles/externalStyle';
import { commonStyles } from '../../../../styles/commonStyle';
import Header from '../../../../commonComponent/header';
import DriverInfo from './components/driverInfo';
import DriverSlider from './components/driverCarSwiper';
import ReviewContainer from './components/reviewContainer';
import { useValues } from '../../../../../App';

const DriverDetails: React.FC = () => {
  const { t } = useValues();
  return (
    <View style={[commonStyles.flexContainer]}>
      <Header
        value={t('findingDriver.title')}
        container={
          <ScrollView
            contentContainerStyle={[external.Pb_80]}
            showsVerticalScrollIndicator={false}
            style={[external.mh_20]}>
            <DriverInfo />
            <DriverSlider />
            <ReviewContainer />
          </ScrollView>
        }
      />
    </View>
  );
};

export default DriverDetails;
