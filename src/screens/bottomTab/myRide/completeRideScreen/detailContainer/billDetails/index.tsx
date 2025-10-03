import { Text, View } from 'react-native';
import React from 'react';
import SolidLine from '../../../../../../commonComponent/solidLine';
import DetailContainer from '../../../../../../commonComponent/detailContainer/index';
import { external } from '../../../../../../styles/externalStyle';
import { styles } from './styles';
import { useValues } from '../../../../../../../App';
import { t } from 'i18next';
import { commonStyles } from '../../../../../../styles/commonStyle';
import color from '../../../../../../themes/appColors';
import { BillDetailProps } from './type';


const BillDetails: React.FC<BillDetailProps> = ({billDetail}) => {
  const { textColorStyle, textRTLStyle, currPrice, currSymbol, viewRTLStyle } = useValues();
  return (
    <View>
      <View style={styles.viewHeder}>
        <Text style={[styles.billSummary, { color: color.whiteColor, textAlign: textRTLStyle }]}>
          {t('myRide.billSummary')}
        </Text>
        <SolidLine />
        <View style={[external.mt_10]}>
    <DetailContainer
    value={[
      <Text style={{ color: color.whiteColor }}>{currSymbol}</Text>, // Red color for currency symbol
      <Text style={{ color: color.whiteColor }}>{currPrice * Number(billDetail.rideFare)}</Text> // Green color for price
    ]}
    title={<Text style={{ color: color.whiteColor }}>{t('myRide.totalAccessFee')}</Text>}
    />
</View>

<View style={[external.mv_10, ]}>
  {billDetail?.totalAccessFee && (
    <DetailContainer
      value={[
        <Text style={{ color: color.whiteColor }}>{currSymbol}</Text>, // Apply red color to currency symbol
        <Text style={{ color: color.whiteColor }}>{currPrice * Number(billDetail.totalAccessFee)}</Text> // Apply green color to the amount
      ]}
      title={<Text style={{ color: color.whiteColor }}>{t('myRide.totalAccessFee')}</Text>}
    />
  )}
</View>

{/* <View style={[external.mv_10]}>
  {billDetail?.totalAccessFee && (
    <DetailContainer
    value={[
      <Text style={{ color: color.whiteColor }}>{currSymbol}</Text>, // Apply red color to currency symbol
      <Text style={{ color: color.whiteColor }}>{currPrice * Number(billDetail.totalAccessFee)}</Text> // Apply green color to the amount
    ]}
      title={<Text style={{ color: color.whiteColor }}>{t('myRide.totalAccessFee')}</Text>}
    />
  )}
</View> */}


        <View style={[, external.js_space, external.ai_center, { flexDirection: viewRTLStyle }]}>
         {billDetail?.couponSaving && <Text style={[commonStyles.regularTextCoupon, {  color: color.whiteColor, textAlign: textRTLStyle }]}>{t('myRide.couponSavings')}</Text>}
          {billDetail?.couponSaving && <Text style={[commonStyles.regularTextCoupon, { color: color.whiteColor, textAlign: textRTLStyle }]}>
            {[currSymbol, currPrice * -(Number(billDetail.couponSaving))]}
          </Text>}
        </View>
      </View>
      <View style={styles.container} />
      <View style={styles.detailContainerText}>
        <View style={[, external.js_space, external.ai_center, { flexDirection: viewRTLStyle }]}>
          <Text style={[commonStyles.regularTextCoupon, { textAlign: textRTLStyle }]}>{t('myRide.totalBill')}</Text>
          <Text style={[commonStyles.regularTextCoupon, { color: color.whiteColor, textAlign: textRTLStyle }]}>
            {[currSymbol, currPrice * (Number(billDetail.rideFare)+Number(billDetail.totalAccessFee)-Number(billDetail.couponSaving))]}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BillDetails;
