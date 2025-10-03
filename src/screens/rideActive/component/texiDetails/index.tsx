import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {useValues} from '../../../../../App';
import styles from '../../styles';
import color from '../../../../themes/appColors';
import {Car} from '../../../../utils/icons/index';
import images from '../../../../utils/images';
import {windowHeight, windowWidth} from '../../../../themes/appConstant';
import Images from '../../../../utils/images';
import {external} from '../../../../styles/externalStyle';

interface driverDataProps {
  driverData: any;
}

const index: React.FC<driverDataProps> = ({driverData}) => {
  const {viewRTLStyle, textRTLStyle, textColorStyle, viewSelfRTLStyle, t} =
    useValues();

  const detail: any = {driverData};

  const getCarImage = () => {
    const id = detail?.driverDetail?.srideDetail?.fareEstimationPrice?.id;
    switch (id) {
      case 30:
        return Images.car1;
      case 31:
        return Images.car2;
      case 32:
        return Images.car3;
      case 33:
        return Images.car3;
      default:
        return Images.car3;
    }
  };

  const vehicleColor =
    detail?.driverDetail?.rideDetail?.driverDetail?.vehicle_color_code ||
    color.blackColor;
  return (
    <View style={[styles.texiDetail, {flexDirection: viewRTLStyle}]}>
      <View style={styles.detailView}>
        <View style={{flexDirection: 'row', left: 5}}>
          <View style={[{paddingRight: 10}]}>
            <Image
              source={getCarImage()}
              style={{
                width: windowWidth(70),
                height: windowHeight(70),
                resizeMode: 'contain',
              }}
            />
          </View>
          <View>
            <Text
              style={[
                styles.texiNo,
                {color: color.red, textAlign: textRTLStyle, fontWeight:700},
              ]}>
                {driverData?.driverDetail?.vehicle_model}
            </Text>
            <Text
              style={[
                styles.texiNo,
                {color: color.red, textAlign: textRTLStyle},
              ]}>
                {driverData?.driverDetail?.vehicle_plate}
              {/* CLMV069 */}
            </Text>
            

            {/* Add price here */}
          </View>
        </View>
      </View>
      {/* <View style={[styles.pinView, { alignItems: viewSelfRTLStyle }]}>
                <View style={{ flexDirection: viewRTLStyle }}>
                    <Text style={styles.pin}>2</Text>
                    <Text style={styles.pin}>2</Text>
                    <Text style={styles.pin}>2</Text>
                    <Text style={styles.pin}>2</Text>
                </View>
                <Text style={[styles.pinTitle, { color: color.whiteColor, textAlign: textRTLStyle }]}>{t('myRide.pin')}</Text>
            </View> */}
    </View>
  );
};
export default index;
