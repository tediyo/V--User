import {Modal, Text, TouchableOpacity, View, Image} from 'react-native';
import React, {useState, useEffect} from 'react';
import {CancelModalProps} from './type';
import {styles} from './style';
import Images from '../../utils/images';
import SolidLine from '../../commonComponent/solidLine';
import color from '../../themes/appColors';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {useValues} from '../../../App';

const CancelModal: React.FC<CancelModalProps> = ({
  showModal,
  onPressCancel,
  onPressReason,
  cancelReasonsArray,
}) => {
  const reasons = [
    'Driver asked to cancel.',
    'Accidental Request',
    'Car has different description',
    'I changed my mind',
    'Picked the wrong location',
    'It is taking too long to find a driver',
    'Custom reason',
  ];
  const [cancelReasons, setCancelReasons] = useState(
    cancelReasonsArray || reasons,
  );
  const {isDark} = useValues();

  return (
    <Modal
      visible={showModal}
      animationType="slide"
      statusBarTranslucent={true}
      style={[
        styles.modalContainer,
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
      ]}
      transparent={true}>
      <TouchableOpacity
        activeOpacity={1}
        style={[styles.modalContainer]}
        onPress={() => {}}>
        <View
          style={[
            styles.outerContainer,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
          ]}>
          <View
            style={[
              styles.innerContainer,
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}>
            {/* <View style={[styles.backgroundImageContainer]}>
                    <Image source={Images.backgroundQuestionMark} style={[styles.imageStyle]}/>
                </View> */}
            <View>
              <View style={[styles.headerContainer]}>
                <Text
                  style={[
                    styles.headerText,
                    {
                      color: isDark ? color.whiteColor : color.blackColor,
                    },
                  ]}>
                  Reason for Canceling
                </Text>
              </View>
              <View style={[styles.reasonOuterConatiner]}>
                <View style={[styles.reasonInnerContainer]}>
                  {reasons.map((reason: any, index: number) => {
                    return (
                      <View key={reason}>
                        <TouchableOpacity
                          style={styles.textContainer}
                          onPress={() => {
                            onPressReason(reason);
                          }}>
                          <Text
                            style={[
                              styles.reasonText,
                              {
                                color: isDark
                                  ? color.lightGray
                                  : color.darkBorder,
                              },
                            ]}>
                            {reason}
                          </Text>
                        </TouchableOpacity>
                        <SolidLine
                          color={color.lightGray}
                          width={windowWidth(300)}
                          marginVertical={windowHeight(14)}
                        />
                      </View>
                    );
                  })}
                </View>
              </View>
              <View style={styles.buttonOuterContainer}>
                <TouchableOpacity
                  style={[styles.buttonContainer]}
                  onPress={onPressCancel}>
                  <Text style={[styles.buttonText]}>Don't Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default CancelModal;
