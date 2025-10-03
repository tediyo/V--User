import { Text, View } from 'react-native';
import React from 'react';
import SolidLine from '../../../../../commonComponent/solidLine';
import { styles } from './styles';
import { useValues } from '../../../../../../App';
import { t } from 'i18next';
import { CancellationDetailProps } from './type';


const CancellationDetails: React.FC<CancellationDetailProps> = ({cancelReason}) => {
  const {
    bgFullStyle,
    linearColorStyle,
    textColorStyle,
    t,
    textRTLStyle
  } = useValues();
  return (
    <View style={[styles.container, { backgroundColor: bgFullStyle }]}>
      <Text style={[styles.billText, { color: textColorStyle, textAlign: textRTLStyle }]}>
        {t('myRide.cancellationReason')}
      </Text>
      <SolidLine marginVertical={10} color={linearColorStyle} />
      <Text style={[styles.paragraph, { color: textColorStyle, textAlign: textRTLStyle }]}>
        {/* {t('myRide.reason')} */}
        {cancelReason}
      </Text>
    </View>
  );
};

export default CancellationDetails;
