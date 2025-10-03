import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { locationCategory } from '../../../data/locationCategory';
import { external } from '../../../styles/externalStyle';
import RadioButton from '../../../commonComponent/radioButton';
import { commonStyles } from '../../../styles/commonStyle';
import { style } from './style';
import color from '../../../themes/appColors';
import { LocationItem } from './types';
import { useValues } from '../../../../App';

type LocationCategoryProps = {
  setCategory: (category: string) => void;
  color?: string;
};

const LocationCategory: React.FC<LocationCategoryProps> = ({ setCategory }) => {
  const { textColorStyle, viewRTLStyle, t } = useValues();
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const handlePress = (item: LocationItem, index: number) => {
    const newSelection = index === selectedItem ? null : index;
    setSelectedItem(newSelection);
    if (newSelection !== null) {
      setCategory(item.title); // Pass the selected category to the parent component
    }
  };

  const getItemStyles = (item: LocationItem) => {
    const backgroundColor =
      item.id === selectedItem ? color.buttonBg : color.whiteColor;
    const textColor =
      item.id === selectedItem ? color.whiteColor : color.blackColor;

    return {
      backgroundColor,
      color: textColor,
    };
  };

  return (
    <View style={[external.mh_20, external.mb_25, external.mt_25, ]}>
      <Text style={[commonStyles.mediumTextBlackText,]}>
        {t('auth.selectCategory')}
      </Text>
      <View style={[external.ai_center, { flexDirection: viewRTLStyle,  }]}>
        {locationCategory.map((item: LocationItem, index: number) => (
          <Pressable
            key={item.id}
            onPress={() => handlePress(item, index)}
            style={[
              style.container,
              getItemStyles(item),
              { borderColor: color.lightRed },
            ]}
          >
            <RadioButton
              onPress={() => handlePress(item, index)}
              checked={index === selectedItem}
              color={color.lightGray}
              
            />
            <Text
              style={[
                commonStyles.regularTextTypes,
                external.ph_5,
                getItemStyles(item),
              ]}
            >
              {t(item.title)}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default LocationCategory;
