import React from 'react';
import {TouchableOpacity, StyleSheet, View, ViewStyle} from 'react-native';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {Shadow} from 'react-native-shadow-2';
import color from '../../themes/appColors';
import {useValues} from '../../../App';
type CircleButtonProps = {
  onPress: () => void;
  IconComponent?: React.FC;
  size: number;
  style?: ViewStyle;
  color?: string;
};

const CircleButton: React.FC<CircleButtonProps> = ({
  onPress,
  IconComponent,
  size,
  style,
  color = 'white',
}) => {
  const {isDark} = useValues();
  return (
    <View style={{...style}}>
      <Shadow distance={2}>
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.button,
            {
              width: windowWidth(size),
              height: windowHeight(size),
              borderRadius: size / 2,
              backgroundColor: color,
            },
          ]}>
          {IconComponent && <IconComponent />}
        </TouchableOpacity>
      </Shadow>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CircleButton;

// import React from 'react';
// import { TouchableOpacity, Image, StyleSheet, View } from 'react-native';
// import { windowHeight, windowWidth } from '../../themes/appConstant';
// import { Shadow } from 'react-native-shadow-2';

// const CircleButton = ({ onPress, imageSource, size, style, imageSize }) => {
//   return (
//     <View style={{...style}}>
//     <Shadow distance={2} >
//       <TouchableOpacity onPress={onPress} style={[styles.button, { width: windowWidth(size), height: windowHeight(size), borderRadius: size / 2 }]} >
//         <Image source={imageSource} style={[styles.image, { width: imageSize, height: imageSize }]} />
//     </TouchableOpacity>
//     </Shadow>

//     </View>

//   );
// };

// const styles = StyleSheet.create({
//   button: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'white', // Change to your preferred color
//   },
//   image: {
//     resizeMode: 'contain',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default CircleButton;
