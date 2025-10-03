import {Image, Text, TextInput, View} from 'react-native';
import React from 'react';
import {LocationDetailProps} from './type';
import {t} from 'i18next';
import styles from './style';
import Images from '../../../utils/images';
import {windowHeight, windowWidth} from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';
import {useValues} from '../../../../App';

const LocationDetail: React.FC<LocationDetailProps> = ({
  locationDetail,
  pickUpLocationName,
  dropOffLocationName,
}) => {
  const themeStyles = {};
  const {isDark} = useValues();
  return (
    <View style={[styles.mainContainer]}>
      <View style={[styles.iconView]}>
        {/* <Image
          source={Images.mapMarker}
          style={[{width: windowWidth(21), height: windowHeight(29)}]}
        /> */}
        <FontAwesome6Icon name="location-dot" size={20} color={color.red} />
        <View style={[styles.verticaldot, {borderColor: color.darkGrey}]} />
        {/* <Image
          source={Images.gpsIcon}
          style={[{width: windowWidth(32), height: windowHeight(30)}]}
        /> */}
        <MaterialIcons name="gps-fixed" size={18} color={color.realRed} />
      </View>
      <View style={styles.inputView}>
        <Text
          style={[
            styles.text,
            {color: isDark ? color.lightgrey2 : color.darkBorder},
          ]}>
          {pickUpLocationName}
        </Text>
        <View style={[styles.horizontaldot, {borderColor: color.darkGrey}]} />
        <Text
          style={[
            styles.text,
            {color: isDark ? color.lightgrey2 : color.darkBorder},
          ]}>
          {dropOffLocationName}
        </Text>
      </View>
    </View>
  );
};

export default LocationDetail;
