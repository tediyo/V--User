import { ScrollView } from 'react-native';
import React from 'react';
import Header from '../../../../commonComponent/header';
import RideContainer from '../rideContainer';
import { external } from '../../../../styles/externalStyle';
import CancellationDetails from './cancellationDetails/index';
import { useValues } from '../../../../../App';
import color from '../../../../themes/appColors';
import { useRoute } from '@react-navigation/native';
import RideDetailContainer from '../rideDetailContainer';


const CancelRideScreen: React.FC = () => {
  const { t } = useValues();
  const route:any = useRoute().params;
  const rideDetail = route?.rideDetail;

  return (
    <Header
      value="Cancel Ride"
      container={
        // <ScrollView
        //   showsVerticalScrollIndicator={false}
        //   contentContainerStyle={[external.Pb_80]}>
        //   <RideContainer rideDetail={rideDetail} mapShow={true} status={t('myRide.cancel')} color={color.alertRed} />
        //   <CancellationDetails cancelReason={rideDetail?.cancelReason}/>
        // </ScrollView>
        <RideDetailContainer rideDetail={rideDetail} />
      }
    />
  );
};

export default CancelRideScreen;
