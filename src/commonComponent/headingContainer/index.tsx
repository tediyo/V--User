import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Pressable,
  Image,
} from 'react-native';
import React from 'react';
import {Back} from '../../utils/icons';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import {styles} from './style';
import {headerPropType} from './types';
import {useValues} from '../../../App';
import color from '../../themes/appColors';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import Images from '../../utils/images';
import CircleButton from '../circleButton';
import Ionicons from 'react-native-vector-icons/Ionicons';

type headingProp = NativeStackNavigationProp<RootStackParamList>;

const HeaderContainer: React.FC<headerPropType> = ({
  value,
  show,
  icon,
  onPressIcon,
}) => {
  const {textColorStyle, bgContainer, imageRTLStyle, viewRTLStyle, isDark} =
    useValues();

  const {goBack} = useNavigation<headingProp>();

  const flexGrowValue: number | null = show ? null : 0.45;
  const justifyContentValue: 'space-between' | null = show
    ? 'space-between'
    : null;

  return (
    <SafeAreaView
      style={[
        styles.viewContainer,
        {justifyContent: justifyContentValue as any},
        {
          flexDirection: viewRTLStyle,
          backgroundColor: isDark ? color.bgDark : color.whiteColor,
        },
      ]}>
      {/* <Pressable
        onPress={() => goBack()}
        style={{
          flexGrow: flexGrowValue as number,
          flexDirection: viewRTLStyle,
          top: windowHeight(20),
          left: windowWidth(20),
          elevation: 4,
        }}>
        <View
          style={[
            styles.container,
            {backgroundColor: bgContainer, top: windowHeight(-5)},
            {transform: [{scale: imageRTLStyle}]},
          ]}>
          <Image
            source={Images.BackIcon}
            style={[
              {
                width: windowWidth(45),
                height: windowHeight(45),
                resizeMode: 'contain',
              },
            ]}
          />
          <Back />
        </View>
      </Pressable> */}
      <CircleButton
        onPress={goBack}
        color={isDark ? color.darkGrey1 : color.whiteColor}
        IconComponent={() => (
          <Ionicons name="arrow-back" size={30} color={color.blackColor} />
        )}
        size={50} // Adjust size as needed
        style={{
          left: 0,
          marginTop: windowHeight(50),
          position: 'absolute',
          zIndex: 2,
        }}
      />
      <Text
        style={[
          styles.textContainer,
          {color: isDark ? color.whiteColor : color.blackColor},
        ]}>
        {value}
      </Text>
      {show && (
        <TouchableOpacity onPress={onPressIcon}>{icon}</TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default HeaderContainer;
