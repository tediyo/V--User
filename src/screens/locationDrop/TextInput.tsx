import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  Animated,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';
import color from '../../themes/appColors';
import { useValues } from '../../../App';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface FloatingLabelInputProps extends TextInputProps {
  label: string;
  width?: any;
}

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  label,
  value = '',
  width,
  onChangeText,
  ...props
}) => {
  const ref = useRef()
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;
  const { isDark } = useValues();
  const [text, setText] = useState()

  useEffect(()=>{
    setText(value)
  },[value])

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute' as const,
    left: windowWidth(15),
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [windowHeight(25), 0],
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [fontSizes.FONT18, fontSizes.FONT12],
    }),
    color: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [color.lightgrey2, color.red],
    }),
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>
      <TextInput
        ref={ref}
        {...props}
        style={[
          styles.input,

          isFocused && styles.focusedInput,
          {
            width: width || windowWidth(300),
            color: isDark ? color.lightGrayInput : color.blackColor,
            paddingRight:text ? 30 : 0
          },
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChangeText={onChangeText}
        value={text}
      />
      {text && <MaterialIcons
        style={{ position: 'absolute', right: 10, top: 25 }}
        name="cancel"
        size={20}
        color={color.red}
        onPress={() => {
          ref.current.clear()
          setText()
          ref.current.focus()
          onChangeText('')
          setText()
        }}
      />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: windowHeight(10),
  },
  input: {
    height: windowHeight(50),
    fontSize: fontSizes.FONT18,
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#aaa',
  },
  focusedInput: {
    borderBottomColor: color.red,
  },
});

export default FloatingLabelInput;
