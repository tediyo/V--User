import {ScrollView, View} from 'react-native';
import React from 'react';
import Header from '../../../../commonComponent/header';
import RideContainer from '../rideContainer';
import {external} from '../../../../styles/externalStyle';
import PendingDetails from './pendingDetails/index';
import color from '../../../../themes/appColors';
import {useValues} from '../../../../../App';
import {useNavigation, useRoute} from '@react-navigation/native';
import Button from '../../../../commonComponent/button';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../navigation/types';
import RideDetailContainer from '../rideDetailContainer';

type PendingPageProp = NativeStackNavigationProp<RootStackParamList>;

const PendingRideScreen: React.FC = () => {
  const {navigate} = useNavigation<PendingPageProp>();
  const route: any = useRoute().params;
  const rideDetail = route?.rideDetail;

  const {t} = useValues();
  return (
    <Header
      value="Pending Ride"
      height={102}
      container={
        <RideDetailContainer
          rideDetail={rideDetail}
          //  onPressMore={()=>{navigate('RideAccepted', {rideDetail:rideDetail})}}
        />
      }
    />
  );
};

export default PendingRideScreen;
