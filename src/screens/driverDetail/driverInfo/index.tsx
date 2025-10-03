import {ScrollView, View} from 'react-native';
import React from 'react';
import Header from '../../../commonComponent/header';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import DriverInfo from '../../bottomTab/category/driverDetails/components/driverInfo/index';
import ReviewContainer from '../../bottomTab/category/driverDetails/components/reviewContainer';
import {useValues} from '../../../../App';
import {RouteProp, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../../../navigation/types';

const DriverInfos: React.FC = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'DriverInfos'>>();
  const driverDetail = route.params;
  const {t} = useValues();
  return (
    <View style={[commonStyles.flexContainer]}>
      <Header
        value={'Driver Profile '}
        container={
          <ScrollView
            contentContainerStyle={[external.Pb_80]}
            showsVerticalScrollIndicator={false}
            style={[external.mh_20]}>
            <DriverInfo driverDetail={driverDetail} />
            {/* <ReviewContainer /> */}
          </ScrollView>
        }
      />
    </View>
  );
};

export default DriverInfos;
