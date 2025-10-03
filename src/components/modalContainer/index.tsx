import { Text, View } from 'react-native';
import React from 'react';
import { commonStyles } from '../../styles/commonStyle';
import color from '../../themes/appColors';
import { external } from '../../styles/externalStyle';
import { fontSizes, windowHeight } from '../../themes/appConstant';
import { useValues } from '../../../App';

const ModalContainer: React.FC = ({ data, title, subtitle }) => {
  const { t } = useValues();
  return (
    <>
      {data.map(item => {
        return (
          <View style={[external.mv_5]}>
            <Text
              style={[
                commonStyles.regularText,
                { color: color.primaryText, fontSize: fontSizes.FONT20 },
              ]}>
              {`\u2022 ${t(item.title)}`}
            </Text>
            <Text
              style={[
                commonStyles.regularText,
                external.mt_2,
                { lineHeight: windowHeight(17) },
              ]}>
              {t(item.subtitle)}
            </Text>
          </View>
        );
      })}
    </>
  );
};

export default ModalContainer;
