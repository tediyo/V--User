import React from 'react';
import { FlatList, View } from 'react-native';
import OfferItem from './sliderItem';
import { sliderData } from '../../../data/homeScreenData/sliderData/index';
import { OfferItemType } from './sliderItem/types';
import { useValues } from '../../../../App';

const HomeSlider = () => {
  const renderItem = ({ item }: OfferItemType) => <OfferItem item={item} />;
  const keyExtractor = (item: any, index: number) => index.toString();
  const { isRTL } = useValues();
  return (
    <View>
      <FlatList
        data={sliderData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        inverted={isRTL ? true : false}
      />
    </View>
  );
};

export default HomeSlider;
