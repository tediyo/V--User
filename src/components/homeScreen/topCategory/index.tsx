import { Animated, Easing, FlatList, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { external } from '../../../styles/externalStyle';
import { styles } from './styles';
import TitleRenderItem from './titleRenderItem/index';
import { useValues } from '../../../../App';
import api from '../../../api/axiosAPI';
import AsyncStorage from '@react-native-async-storage/async-storage';
import color from '../../../themes/appColors';
import LoadingModal from '../../loadingModal';

interface CategoryItem {
  id: number;
  title: string;
  estimate: number;
  distance: number;
  duration: number;
  currencyCode: string;
  seatCapacity: number;
  vehicleCategoryId: Number;
}

interface TopCategoryProps {
  onCategorySelect: (category: CategoryItem) => void;
  distance: number;
  duration: number;
}

const TopCategory: React.FC<TopCategoryProps> = ({
  onCategorySelect,
  distance,
  duration,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { isRTL, isDark } = useValues();
  const opacityAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('authToken');

        if (userJson && token) {
          const user = JSON.parse(userJson);
          const customerId = user.id;
          if (distance > 0 && duration > 0) {
            const fareEstimateResponse: any = await api.post(
              '/api/v1/gateway/fareEstimate',
              {
                distance,
                customer_id: parseInt(customerId, 10),
                estimated_time: duration,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            if (
              fareEstimateResponse &&
              Array.isArray(fareEstimateResponse.responseDescription)
            ) {
              const responseDescription =
                fareEstimateResponse.responseDescription;

              if (responseDescription.length > 0) {
                const mappedCategories = responseDescription.map((item: any) => ({
                  id: item.id,
                  title: item.display_name,
                  estimate: item.estimate,
                  distance: item.distance,
                  duration: item.duration,
                  seatCapacity: item.seatCapacity,
                  currencyCode: item.currency_code,
                  vehicleCategoryId: item.vehicleCategoryId,
                }));

                setCategories(mappedCategories);
                setActiveCategory(mappedCategories[0].title);
                onCategorySelect(mappedCategories[0]);
              } else {
                // Continue showing the loading if responseDescription is empty
                console.warn('responseDescription is empty.');
              }
            } else {
              console.error('Invalid response structure or missing data.');
            }
          }

        } else {
          console.error('User ID or token is missing.');
        }
      } catch (error) {
        console.error('Failed to fetch categories or fare estimate:', error);
      }
    };

    fetchCategories();
  }, [distance, duration, TopCategory]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.3,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [opacityAnim]);

  const itemSeparator = () => {
    return <View style={styles.itemSeparator} />;
  };

  const handleCategorySelect = (item: CategoryItem) => {
    setActiveCategory(item.title);
    onCategorySelect(item);
  };

  const renderSkeletonItem = () => (
    <Animated.View
      style={[
        styles.skeletonItem,
        {
          opacity: opacityAnim,
          backgroundColor: isDark ? color.darkPrimary : color.primaryGray,
        },
      ]}>
      <View
        style={[
          styles.skeletonTitle,
          { backgroundColor: isDark ? color.darkGrey1 : color.lightGray },
        ]}
      />
      <View
        style={[
          styles.skeletonSubtitle,
          { backgroundColor: isDark ? color.darkGrey1 : color.lightGray },
        ]}
      />
    </Animated.View>
  );

  const renderItem = ({ item }: { item: CategoryItem }) => (
    <TitleRenderItem
      item={item}
      onPress={() => handleCategorySelect(item)}
      isActive={item.title === activeCategory}
    />
  );

  return (
    <View style={[styles.container, { zIndex: -10 }]}>
      {(distance == 0 && duration == 0) ? (
        <FlatList
          data={[...Array(3).keys()]}
          renderItem={renderSkeletonItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={itemSeparator}
          contentContainerStyle={[external.mh_2]}
          inverted={isRTL ? true : false}
        />
      ) : (
        <FlatList
          ItemSeparatorComponent={itemSeparator}
          data={categories}
          renderItem={renderItem}
          contentContainerStyle={[external.mh_2]}
          horizontal
          showsHorizontalScrollIndicator={false}
          inverted={isRTL ? true : false}
        // onViewableItemsChanged={onViewableItemsChanged}
        // viewabilityConfig={viewabilityConfig}
        />
      )}
    </View>
  );
};

export default TopCategory;
