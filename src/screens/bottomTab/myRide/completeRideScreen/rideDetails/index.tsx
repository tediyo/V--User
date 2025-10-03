import React from 'react';
import { Text, View, ImageBackground } from 'react-native';
import Images from '../../../../../utils/images';
import DetailContainer from '../../../../../commonComponent/detailContainer';
import { external } from '../../../../../styles/externalStyle';
import SolidLine from '../../../../../commonComponent/solidLine';
import TaxiDetails from '../detailContainer/taxiDetails';
import { styles } from './styles';
import { windowHeight } from '../../../../../themes/appConstant';
import { useValues } from '../../../../../../App';
import { commonStyles } from '../../../../../styles/commonStyle';
import color from '../../../../../themes/appColors';
import { RideDetailsProps } from './type';

const RideDetails: React.FC<RideDetailsProps> = ({rideDetail}) => {
  const { isDark, textRTLStyle, t, currPrice, currSymbol, textColorStyle, viewRTLStyle } = useValues();
  const detailImage = isDark ? Images.rideDetailDark : Images.rideDetail;



  return (
    <ImageBackground style={styles.imageBackground} source={detailImage}>
      <View style={styles.container}>
        <DetailContainer value={rideDetail?.tripInfo.pickUpTime} title={t('myRide.date')} />
        <View style={[external.mv_10]}>
          <DetailContainer value={'12000052'} title={t('myRide.tripCompleted')} />
        </View>
      </View>
      <View>
        <TaxiDetails vehicleDetail={rideDetail?.vehicleInfo} paddingHorizontal={windowHeight(30)} />
      </View>
      <View style={styles.billSummaryContainer}>
        <Text style={[styles.billSummaryText, { textAlign: textRTLStyle }]}>{t('myRide.billSummary')}</Text>
        <SolidLine />
        <View style={[external.mt_10]}>
          <DetailContainer value={[currSymbol, currPrice * Number(rideDetail?.billInfo.rideFare)]} title={t('myRide.rideFare')} />
        </View>
        <View style={[external.mv_10]}>
          {rideDetail?.billInfo.totalAccessFee && <DetailContainer value={[currSymbol, currPrice * Number(rideDetail?.billInfo.totalAccessFee)]} title={t('myRide.totalAccessFee')} />}
        </View>
        <View style={[, external.js_space, external.ai_center, { flexDirection: viewRTLStyle }]}>
          {rideDetail?.billInfo.couponSaving && <Text style={[commonStyles.regularText, { textAlign: textRTLStyle }]}>{t('myRide.couponSavings')}</Text>}
         {rideDetail?.billInfo.couponSaving && <Text style={[commonStyles.regularText, { color: color.alertRed, textAlign: textRTLStyle }]}>
            {[currSymbol, currPrice * -(Number(rideDetail?.billInfo.couponSaving))]}
          </Text>}
        </View>
      </View>
      <View style={styles.dashedLine} />
      <View style={styles.billSummaryContainer}>
        <View style={[, external.js_space, external.ai_center, { flexDirection: viewRTLStyle }]}>
          <Text style={[commonStyles.regularText, { textAlign: textRTLStyle }]}>{t('myRide.totalBill')}</Text>
          <Text style={[commonStyles.regularText, { color: color.price, textAlign: textRTLStyle }]}>
            {[currSymbol, currPrice * (Number(rideDetail?.billInfo.rideFare)+Number(rideDetail?.billInfo.totalAccessFee)-Number(rideDetail?.billInfo.couponSaving))]}
          </Text>
        </View>
      </View>
      <SolidLine height={4} marginVertical={10} />
      <View style={styles.paymentMethodContainer}>
        <Text style={[styles.paymentMethodText, { textAlign: textRTLStyle }]}>{t('myRide.paymentMethod')}</Text>
        <SolidLine marginVertical={10} />
        <DetailContainer value={`#${rideDetail?.paymentInfo.paymentId}`} title={t('myRide.paymentID')} />
        <View style={[external.mv_10]}>
          <DetailContainer value={t('myRide.cash')} title={t('myRide.methodType')} />
        </View>
        <DetailContainer value={t('myRide.paid')} title={t('myRide.status')} />
      </View>
    </ImageBackground>
  );
};

export default RideDetails;
