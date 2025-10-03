import {View} from 'react-native';
import React from 'react';
import {commonStyles} from '../../styles/commonStyle';
import HeaderContainer from '../headingContainer';
import {HeaderTypes} from './types';
import {styles} from './styles';
import {useValues} from '../../../App';
import color from '../../themes/appColors';
import CircleButton from '../circleButton';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const Header: React.FC<HeaderTypes> = ({
  value,
  container,
  backgroundColor,
  height,
  borderColor,
  borderRadius,
  paddingBottom,
}) => {
  const {bgFullStyle, linearColorStyle, isDark} = useValues();
  const {goBack} = useNavigation<ProfileScreenProps>();
  return (
    <View
      style={[
        commonStyles.flexContainer,
        {
          backgroundColor:
            backgroundColor || isDark ? color.bgDark : color.whiteColor,
        },
      ]}>
      <View
        style={[
          styles.headerView,
          {
            paddingBottom: paddingBottom || 0,
            backgroundColor: borderColor || isDark ? color.bgDark : bgFullStyle,
            height: height || '12%',
            borderRadius: borderRadius || 0,
          },
        ]}>
        {/* <CircleButton
          onPress={goBack}
          IconComponent={() => (
            <Ionicons name="arrow-back" size={30} color={color.blackColor} />
          )}
          size={50}
          style={{
            marginLeft: 25,
            marginTop: 50,
            position: 'absolute',
            zIndex: 2,
          }}
        /> */}
        <View
          style={{
            backgroundColor: isDark ? color.bgDark : color.whiteColor,
            height: '100%',
            borderRadius: borderRadius || 0,
          }}>
          <HeaderContainer value={value} />
        </View>
      </View>
      <View>{container}</View>
    </View>
  );
};

export default Header;
