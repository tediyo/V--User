import { FlatList, View } from 'react-native';
import React from 'react';
import { categoryData } from '../../../../data/categoryData';
import { external } from '../../../../styles/externalStyle';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import CategoryItem from './categoryItem';

type CategoryDetailScreen = NativeStackNavigationProp<RootStackParamList>;

const CategoryDetail: React.FC = () => {
  const { navigate } = useNavigation<CategoryDetailScreen>();
  const renderItem = ({ item }: itemType) => (
    <CategoryItem
      item={item}
      onPress={() => navigate(item.screenName as any)}
    />
  );
  return (
    <View style={[external.as_center]}>
      <FlatList renderItem={renderItem} data={categoryData} />
    </View>
  );
};

export default CategoryDetail;
