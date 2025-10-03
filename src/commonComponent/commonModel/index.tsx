import React from 'react';
import {View, Modal, TouchableOpacity} from 'react-native';
import {styles} from './style';
import {CommonModelTypes, AnimationType} from './types';
import {useValues} from '../../../App';
import color from '../../themes/appColors';

const CommonModal: React.FC<CommonModelTypes> = ({
  isVisible,
  value,
  animationType,
  justifyContent,
  paddingTop,
  closeModal,
  onPress,
}) => {
  const {isDark} = useValues();

  return (
    <Modal
    statusBarTranslucent
      visible={isVisible}
      transparent={true}
      onRequestClose={closeModal}
      statusBarTranslucent={true}
      animationType={animationType || AnimationType.Slide}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.container,
          {justifyContent: justifyContent || 'center'},
          {paddingTop: paddingTop},
        ]}>
        <TouchableOpacity
          activeOpacity={1}
          style={[
            styles.valueBar,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
          ]}>
          <View>{value}</View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default CommonModal;
