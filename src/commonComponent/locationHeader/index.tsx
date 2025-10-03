import {
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Pressable,
  Image,
} from 'react-native';
import React from 'react';
import { Back } from '../../utils/icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { styles } from './style';
import { headerPropType } from './types';
import { useValues } from '../../../App';
import color from '../../themes/appColors';
import images from '../../utils/images';
import Images from '../../utils/images';

type headingProp = NativeStackNavigationProp<RootStackParamList>;

const LocationHeader: React.FC<headerPropType> = ({
  value,
  
  show,
  icon,
  onPressIcon,
}) => {
  const { textColorStyle, bgContainer, imageRTLStyle, viewRTLStyle } =
    useValues();
    const navigation = useNavigation();

 // Set Up Navigation for Back Button placed at the top right of the upper card
  const goBack  = () => {
    navigation.navigate('AddNewLocation');};

  const flexGrowValue: number | null = show ? null : 0.45;
  const justifyContentValue: 'space-between' | null = show
    ? 'space-between'
    : null;

  return (
    <SafeAreaView
      style={[
        styles.viewContainer,
        { justifyContent: justifyContentValue as any },
        { flexDirection: viewRTLStyle },
      ]}>
      <Pressable
        onPress={() => goBack()}
        style={{
          flexGrow: flexGrowValue as number,
          flexDirection: viewRTLStyle,
          
        }}>
        <View
          style={[
            styles.container,
            // { backgroundColor: color.lightRed },
            { transform: [{ scale: imageRTLStyle }] },
          ]}>
             {/* <Image source={Images.backIcon} style={{ width: 45, height: 45  }} />  */}
          {/* <Back /> */}
        </View>
      </Pressable>
      <Text style={[styles.textContainer, { color: color.blackColor }]}>
        {value}
      </Text>
      {show && (
        <TouchableOpacity onPress={onPressIcon}>{icon}</TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default LocationHeader;
