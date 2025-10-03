import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { styles } from '../style';
import { useValues } from '../../../../../../../../App';

const PackageItem: React.FC = ({ item, onPress }) => {
  const { textColorStyle, bgFullLayout } = useValues();
  return (
    <View>
      <TouchableOpacity style={[styles.container, { backgroundColor: bgFullLayout }]} onPress={onPress}>
        <Text style={[styles.titleText, { color: textColorStyle }]}>{item.title}</Text>
        <View style={styles.separator} />
        <Text style={styles.kmText}>{item.km}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PackageItem;
