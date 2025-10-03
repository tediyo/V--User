import { Image, Text, View , } from 'react-native';
import React from 'react';
import Images from '../../../../../../utils/images';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { external } from '../../../../../../styles/externalStyle';
import { styles } from './styles';
import { useValues } from '../../../../../../../App';
import { Car } from '../../../../../../utils/icons';
import images from '../../../../../../utils/images';
import { TaxiDetailsProps } from './type';
const TaxiDetails: React.FC<TaxiDetailsProps> = ({ paddingHorizontal,vehicleDetail }) => {
  const { linearColorStyle, textColorStyle, viewRTLStyle, textRTLStyle, t } = useValues();
  return (
    <View
      style={[
        styles.container,
        { paddingHorizontal: paddingHorizontal },
        { backgroundColor: linearColorStyle, flexDirection: viewRTLStyle },
      ]}>
      <Image source={images.CarIcon} style={{ width: 54, height: 54,  }} />
      <View>
        <Text style={[commonStyles.regularText, { color: textColorStyle, textAlign: textRTLStyle }]}>
          {t('myRide.texiDetail')} 
          {/* {vehicleDetail?.model} */}
        </Text>
        <View style={{ flexDirection: viewRTLStyle }}>
          <View style={styles.carIcon}>
            
          </View>
          
        </View>
      </View>
    </View>
  );
};

export default TaxiDetails;
