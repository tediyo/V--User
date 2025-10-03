import {ScrollView, View} from 'react-native';
import React from 'react';
import {useRoute} from '@react-navigation/native';
import RideContainer from '../rideContainer';
import Header from '../../../../commonComponent/header';
import RideDetails from './rideDetails/index';
import {external} from '../../../../styles/externalStyle';
import Button from '../../../../commonComponent/button';
import color from '../../../../themes/appColors';
import {useValues} from '../../../../../App';
import RideDetailContainer from '../rideDetailContainer';

const CompleteRideScreen: React.FC = () => {
  const route: any = useRoute().params;
  const rideDetail = route?.rideDetail;
  const {t} = useValues();
  return (
    <Header
      value="Complete Ride"
      container={
        // <ScrollView
        //   showsVerticalScrollIndicator={false}
        //   contentContainerStyle={[external.Pb_80]}>
        //   <RideContainer rideDetail={rideDetail} mapShow={true} status={t('myRide.completed')} color={color.completeColor} />
        //   <RideDetails rideDetail={rideDetail}/>
        //   <View style={[external.mh_20, external.mt_10, external.mb_20]}>
        //     {/* Download invoice may not be needed */}
        //     {/* <Button title={t('myRide.downloadInvoice')} /> */}
        //   </View>
        // </ScrollView>
        <RideDetailContainer rideDetail={rideDetail} />
      }
    />
  );
};

export default CompleteRideScreen;
