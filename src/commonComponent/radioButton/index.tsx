import React, { memo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { external } from '../../styles/externalStyle';
import { RadioBox, RadioBoxPrimary } from '../../utils/icons/index';
import { RadioButtonProps } from './type';

const RadioButton: React.FC<RadioButtonProps> = ({ onPress, checked, color }) => {
  return (
    <View>
      <TouchableOpacity style={[external.fd_row]} onPress={onPress}>
        {checked ? <RadioBoxPrimary color={color} /> : <RadioBox />}
      </TouchableOpacity>
    </View>
  );
};

export default memo(RadioButton);