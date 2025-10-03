import React from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import {style} from './style';
import color from '../../themes/appColors';
import {InputTextProps} from './type';
import {external} from '../../styles/externalStyle';
import {useValues} from '../../../App';

const InputText: React.FC<InputTextProps> = ({
  title,
  placeholder,
  icon,
  show,
  marginVertical,
  backgroundColor,
  placeholderTextColor,
  rightIcon,
  onPress,
  keyboard,
  value,
  onChangeText,
  additionalInput, // New prop for additional input like country code
  titleStyle,
  placeholderStyle,
  onChange,
}) => {
  const {bgFullStyle, textColorStyle, textRTLStyle, isDark} = useValues();

  return (
    <View style={[style.container, {marginVertical}]}>
      <Text style={[style.title, titleStyle]}>{title}</Text>
      <View
        style={[
          // style.textInputContainer,
          {backgroundColor: color.whiteColor},
          {borderColor: isDark ? color.darkBorder : color.border},
        ]}>
        {show && <View style={[external.mh_5]}>{icon}</View>}
        {additionalInput && (
          <View style={style.additionalInputContainer}>{additionalInput}</View>
        )}
        <TextInput
          style={[style.textInputColor, placeholderStyle]}
          placeholder={placeholder}
          cursorColor={color.red}
          selectionColor={color.red}
          placeholderTextColor={placeholderTextColor || color.darkGrey1}
          keyboardType={keyboard}
          value={value}
          onChangeText={onChangeText}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onPress}>{rightIcon}</TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default InputText;
