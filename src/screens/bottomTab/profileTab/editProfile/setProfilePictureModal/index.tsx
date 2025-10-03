import React from 'react';
import {View, Text, Modal, TouchableOpacity, Image} from 'react-native';
import {SetProfilePictureModalProps} from './type';
import Button from '../../../../../commonComponent/button';
import {useValues} from '../../../../../../App';
import {styles} from './style';
import Images from '../../../../../utils/images';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../themes/appConstant';
import Entypo from 'react-native-vector-icons/Entypo';
import color from '../../../../../themes/appColors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SolidLine from '../../../../../commonComponent/solidLine';

const SetProfilePictureModal: React.FC<SetProfilePictureModalProps> = ({
  isVisible,
  onPressModal,
  onPressTakePicture,
  onPressChooseFromGallery,
  onPressDeletePicture,
}) => {
  const {t, isDark} = useValues();

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      statusBarTranslucent={true}
      style={[
        styles.modalStyle,
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
      ]}>
      <TouchableOpacity onPress={onPressModal} style={[styles.container]}>
        <View
          style={[
            styles.mainContainer,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
          ]}>
          <View
            style={[
              styles.outerContainer,
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}>
            <View
              style={[
                styles.innerContainer,
                {
                  backgroundColor: isDark
                    ? color.darkPrimary
                    : color.whiteColor,
                },
              ]}>
              <Text
                style={[
                  {
                    fontSize: fontSizes.FONT21,
                    fontWeight: '500',
                    textAlign: 'center',
                    paddingBottom: windowHeight(20),
                    color: isDark ? color.lightGray : color.blackColor,
                  },
                ]}>
                Select profile picture{' '}
              </Text>
              <TouchableOpacity
                style={[
                  styles.takePicturebuttonContainer,
                  {
                    backgroundColor: isDark
                      ? color.darkPrimary
                      : color.whiteColor,
                  },
                ]}
                onPress={onPressTakePicture}>
                <Entypo name="camera" size={25} color={color.red} />
                <Text
                  style={[
                    styles.buttonText,
                    {
                      color: isDark ? color.lightgrey2 : color.darkBorder,
                    },
                  ]}>
                  {t('button.takePicture')}
                </Text>
              </TouchableOpacity>
              <View
                style={[
                  {
                    alignSelf: 'center',
                  },
                ]}>
                <SolidLine width={windowWidth(340)} />
              </View>
              <TouchableOpacity
                style={[
                  styles.chooseFromGallerybuttonContainer,
                  {
                    backgroundColor: isDark
                      ? color.darkPrimary
                      : color.whiteColor,
                  },
                ]}
                onPress={onPressChooseFromGallery}>
                <FontAwesome name="photo" size={25} color={color.red} />
                <Text
                  style={[
                    styles.buttonText,
                    {
                      color: isDark ? color.lightgrey2 : color.darkBorder,
                    },
                  ]}>
                  {t('button.chooseFromGallery')}
                </Text>
              </TouchableOpacity>
              {/* <TouchableOpacity
              style={[styles.deleteImagebuttonContainer]}
              onPress={onPressDeletePicture}>
              <Text style={[styles.buttonText]}>{t('button.deleteImage')}</Text>
            </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default SetProfilePictureModal;
