import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  TextInput,
  Animated,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import {windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';
import {useValues} from '../../../App';

interface FloatingLabelInputProps extends TextInputProps {
  label: string;
}

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  label,
  value = '',
  onChangeText,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;
  const {isDark} = useValues();

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false, // useNativeDriver must be false for color/fontSize animations
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute' as const,
    left: 5,
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [20, 0], // Adjust these values to control the label position
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [20, 12], // Adjust font sizes for unfocused/focused states
    }),
    color: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: ['#aaa', color.buttonBg], // Placeholder color to focused color
    }),
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>
      <TextInput
        {...props}
        style={[
          styles.input,
          {color: isDark ? color.whiteColor : color.blackColor},
          isFocused && styles.focusedInput,
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChangeText={onChangeText}
        value={value}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    marginVertical: 12,
  },
  input: {
    height: 40,
    fontSize: 16,
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#aaa',
  },
  focusedInput: {
    borderBottomColor: color.red, // Border color when focused
  },
});

export default FloatingLabelInput;
