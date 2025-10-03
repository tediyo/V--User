import {Text, View, Modal, TouchableOpacity, Pressable} from 'react-native';
import React, {useState} from 'react';
import {AlertModalInterface} from './type';
import {styles} from './style';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {useValues} from '../../../App';
const AlertModal: React.FC<AlertModalInterface> = ({
  showModal,
  borderColor,
  backgroundColor,
  height,
  alertMessage,
  onPressOk,
  onPressCancel,
  confirmationButtonText,
  header,
  headerTextColor,
  messageTextColor,
  cancelButtonText,
}) => {
  const {isDark} = useValues();
  return (
    <Modal
      visible={showModal}
      animationType="slide"
      style={[
        styles.modalContainer,
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
      ]}
      statusBarTranslucent
      transparent={true}>
      <Pressable style={[styles.pressableContainer]}>
        <View
          style={[
            styles.alertContainer,
            {
              height: height || windowHeight(220),
              width: '85%',
              backgroundColor:
                borderColor || isDark ? color.darkPrimary : color.whiteColor,
            },
          ]}>
          <View
            style={[
              styles.innerAlertContainer,
              {
                backgroundColor:
                  backgroundColor || isDark
                    ? color.darkPrimary
                    : color.whiteColor,
              },
            ]}>
            <View style={[styles.bodyContainer]}>
              <Text
                style={[
                  styles.headerTextStyle,
                  {
                    color:
                      headerTextColor || isDark
                        ? color.lightGray
                        : color.blackColor,
                  },
                ]}>
                {header || 'Confirmation'}
              </Text>
              <View style={[styles.alertMessageContainer]}>
                <Text
                  style={[
                    styles.textContainer,
                    {
                      color:
                        messageTextColor || isDark
                          ? color.lightgrey2
                          : color.darkBorder,
                    },
                  ]}>
                  {alertMessage}
                </Text>
              </View>
            </View>

            {onPressCancel && (
              <TouchableOpacity
                style={[
                  styles.buttonConfirmStyle,
                  {
                    width: windowWidth(110),
                    minHeight: windowHeight(48),
                    backgroundColor: isDark ? color.darkGrey1 : color.lightRed,
                  },
                ]}
                onPress={onPressOk}>
                <Text style={[styles.buttonTextStyle]}>
                  {confirmationButtonText || 'Ok'}
                </Text>
              </TouchableOpacity>
            )}

            {!onPressCancel && (
              <View
                style={{
                  position: 'absolute',
                  bottom: windowHeight(35),
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'center',
                }}>
                <TouchableOpacity
                  style={[styles.buttonOkAloneStyle]}
                  onPress={onPressOk}>
                  <Text
                    style={{
                      fontSize: fontSizes.FONT21,
                      color: color.whiteColor,
                    }}>
                    {confirmationButtonText || 'Ok'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {onPressCancel && (
              <TouchableOpacity
                style={[
                  styles.buttonCancelStyle,
                  {width: windowWidth(110), minHeight: windowHeight(48)},
                ]}
                onPress={onPressCancel}>
                <Text style={[styles.buttonTextStyle]}>
                  {cancelButtonText || 'Cancel'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default AlertModal;
