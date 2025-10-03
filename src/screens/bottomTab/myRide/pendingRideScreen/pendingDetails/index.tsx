import { Text, View } from 'react-native';
import React from 'react';
import TaxiDetails from '../../completeRideScreen/detailContainer/taxiDetails/index';
import BillDetails from '../../completeRideScreen/detailContainer/billDetails/index';
import { commonStyles } from '../../../../../styles/commonStyle';
import { external } from '../../../../../styles/externalStyle';
import { otpData } from '../../../../../data/otpData/index';
import { styles } from './styles';
import { windowHeight } from '../../../../../themes/appConstant';
import { useValues } from '../../../../../../App';
import { PendingDetailsProps } from './type';

const PendingDetails: React.FC<PendingDetailsProps> = ({rideDetail}) => {
  const { bgFullStyle, viewRTLStyle, textRTLStyle, t } = useValues();
  return (
    <View style={[styles.container, { backgroundColor: bgFullStyle }]}>
      <View style={[styles.pendingViewContainer, { flexDirection: viewRTLStyle }]}>
        <Text style={[commonStyles.regularText, external.fg_1, { textAlign: textRTLStyle }]}>
          {t('myRide.pin')}
        </Text>
        {otpData.map(item => {
          return (
            <View style={styles.viewData}>
              <Text style={[commonStyles.extraBold]}>{item.number}</Text>
            </View>
          );
        })}
      </View>
     
       <TaxiDetails vehicleDetail={rideDetail?.vehicleInfo} paddingHorizontal={windowHeight(10)} />
      <BillDetails  billDetail={rideDetail?.billInfo}/>  

    </View>
  );
};

export default PendingDetails;
