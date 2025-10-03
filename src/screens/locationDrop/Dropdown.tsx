import React from 'react';
import {View, TouchableOpacity, StyleSheet, Text} from 'react-native';
import {fontSizes, windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';
import {PickLocation} from '../../utils/icons';
import {useValues} from '../../../App';

interface DropdownProps {
  visible: boolean;
  data: Array<{place_id: string; description: string}>;
  onSelect: (item: {place_id: string; description: string}) => void;
  onClose: () => void;
}

const Dropdown: React.FC<DropdownProps> = ({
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
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
      ]}>
      {data.map((item, index) => (
        <TouchableOpacity
          key={`${item.place_id}-${index}`}
          onPress={() => {
            onSelect(item);
            onClose();
          }}
          style={[
            dropdownStyles.item,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
          ]}>
          <Text
            style={{
              fontSize: fontSizes.FONT22,
              color: isDark ? color.whiteColor : color.blackColor,
            }}>
            <PickLocation colors={color.red} />
            {item.description}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const dropdownStyles = StyleSheet.create({
  dropdownContainer: {
    //position: 'absolute',
    zIndex: 100,
    elevation: 5,
    backgroundColor: color.whiteColor,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: color.red,
    maxHeight: 600,
    width: windowWidth(370),
  },
  item: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: color.red,
    backgroundColor: color.whiteColor,
  },
});

export default Dropdown;
