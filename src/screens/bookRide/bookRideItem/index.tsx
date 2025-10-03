import { Image, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { external } from '../../../styles/externalStyle';
import { styles } from '../styles';
import SolidLine from '../../../commonComponent/solidLine';
import { commonStyles } from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import { Info } from '../../../utils/icons';
import { bookRideItemType } from './types';
import { useValues } from '../../../../App';

const BookRideItem: React.FC<bookRideItemType> = ({ item, onPress, isSelected, onPressAlternate }) => {
  const { bgContainer, textColorStyle, t } = useValues();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: isSelected ? color.selectPrimary : bgContainer, borderColor: isSelected ? color.buttonBg : bgContainer }]}
      onPress={onPress}
    >
      <View style={[external.ai_center]}>
        <Image resizeMode="contain" style={styles.img} source={item.img} />
        <View style={styles.solidLineView}>
          <SolidLine color={color.primaryGray} />
        </View>
      </View>
      <TouchableOpacity style={[external.fd_row, external.js_space, external.mh_8]} onPress={onPressAlternate}>
        <Text style={[commonStyles.regularText, { color: textColorStyle }]}>
          {t(item.title)}
        </Text>
        <View >
          <Info />
        </View>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default BookRideItem;
