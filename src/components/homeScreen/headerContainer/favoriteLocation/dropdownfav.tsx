import React from 'react';
import {View, TouchableOpacity, StyleSheet, Text} from 'react-native';
import color from '../../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import {PickLocation} from '../../../../utils/icons';
import {useValues} from '../../../../../App';

interface DropdownProps {
  visible: boolean;
  data: Array<{place_id: string; description: string}>;
  onSelect: (item: {place_id: string; description: string}) => void;
  onClose: () => void;
}

const Dropdownfav: React.FC<DropdownProps> = ({
  visible,
  data,
  onSelect,
  onClose,
}) => {
  if (!visible) return null;
  const {isDark} = useValues();
  return (
    <View
      style={[
        dropdownStyles.dropdownContainer,
        {backgroundColor: isDark ? color.darkPrimary : color.lightGray},
      ]}>
      {data.length === 0 ? (
        <Text
          style={[
            dropdownStyles.noDataText,
            {color: isDark ? color.whiteColor : color.blackColor},
          ]}>
          No locations available
        </Text>
      ) : (
        data.map((item, index) => (
          <TouchableOpacity
            key={`${item.place_id}-${index}`}
            onPress={() => {
              onSelect(item);
              onClose();
            }}
            style={[
              dropdownStyles.item,
              {backgroundColor: isDark ? color.darkPrimary : color.red},
            ]}>
            <Text
              style={[
                dropdownStyles.itemText,
                {color: isDark ? color.whiteColor : color.blackColor},
              ]}>
              <PickLocation colors={color.red} />
              {item.description}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );
};

const dropdownStyles = StyleSheet.create({
  dropdownContainer: {
    zIndex: 1000,
    elevation: 5,
    backgroundColor: color.lightGray,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: color.red,
    maxHeight: windowHeight(2000),
    width: windowWidth(350),
  },
  item: {
    padding: 10,
    zIndex: 1000,
    borderBottomWidth: 2,
    borderBottomColor: color.red,
    backgroundColor: color.lightGray,
  },
  itemText: {
    zIndex: 1000,
    fontSize: fontSizes.FONT22,
    color: color.blackColor,
  },
  noDataText: {
    padding: 10,
    textAlign: 'center',
    color: color.lightGray,
  },
});

export default Dropdownfav;
