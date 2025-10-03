import {Modal, Pressable, Text, View} from 'react-native';
import React from 'react';
import {LoadingModalProps} from './type';
import {styles} from './style';
import color from '../../themes/appColors';
import {CircleSnail} from 'react-native-progress';
import {windowHeight} from '../../themes/appConstant';

const LoadingModal: React.FC<LoadingModalProps> = ({
  showModal,
  onPress,
  loadingMessage,
}) => {
  return (
    <Modal
    statusBarTranslucent
      visible={showModal}
      animationType="none"
      style={[styles.modalContainer]}
      statusBarTranslucent={true}
      transparent={true}>
      <Pressable style={[styles.pressableContainer]} onPress={onPress}>
        <View style={[styles.mainContainer]}>
          <View style={[styles.spinnerStyle]}>
            <CircleSnail
              color={color.whiteColor}
              size={windowHeight(160)}
              thickness={5}
            />
          </View>
          <View style={[styles.loadingMessageContainer]}>
            <Text style={[styles.loadingMessageText]}>{loadingMessage}</Text>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default LoadingModal;
