import { Text, TextInput, View } from 'react-native';
import React from 'react';
import { commonStyles } from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import { external } from '../../../../styles/externalStyle';
import { styles } from './styles';
import { useValues } from '../../../../../App';
import { description, fiveBoxes } from '../../../../constant';
const DescriptionText: React.FC = () => {
  const { bgContainer, textColorStyle, textRTLStyle, isDark } = useValues();
  return (
    <View style={[external.mt_10]}>
      <Text
        style={[
          commonStyles.extraBold,
          { color: textColorStyle },
          { textAlign: textRTLStyle },
        ]}>
        {description}
      </Text>
      <View style={[styles.container, { backgroundColor: bgContainer, borderColor: isDark ? color.darkBorder : color.border }]}>
        <TextInput
          multiline={true}
          placeholderTextColor={color.subtitle}
          style={[
            external.pv_10,
            external.ph_20,
            commonStyles.regularText,
            { textAlign: textRTLStyle },
          ]}
          placeholder={fiveBoxes}
        />
      </View>
    </View>
  );
};

export default DescriptionText;
