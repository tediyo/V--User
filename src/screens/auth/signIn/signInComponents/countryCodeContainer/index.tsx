import React, {useState} from 'react';
import {Text, TextInput, View, Image} from 'react-native';
import {commonStyles} from '../../../../../styles/commonStyle';
import {external} from '../../../../../styles/externalStyle';
import color from '../../../../../themes/appColors';
import styles from '../../styles';
import {windowWidth, windowHeight, fontSizes} from '../../../../../themes/appConstant';
import {CountryCodeType} from './types';
import {useValues} from '../../../../../../App';
import Images from '../../../../../utils/images';
import VerticalLine from '../../../../../commonComponent/verticalLine';

const CountryCodeContainer: React.FC<CountryCodeType> = ({
  width,
  phoneNumber,
  isValid,
  handlePhoneInputChange,
}) => {
  const {
    textColorStyle,
    t,
    textRTLStyle,
    viewRTLStyle,
    linearColorStyle,
    isDark,
  } = useValues();

  return (
    <View style={{marginTop: windowHeight(58)}}>
      <Text
        style={[
          commonStyles.mediumTextBlack,
          {color: color.blackColor},
          {textAlign: textRTLStyle},
          {marginTop: windowHeight(0)},
          {fontSize: fontSizes.FONT24},
        ]}>
        {t('auth.phone')}
      </Text>
      <View
        style={[
          external.fd_row,
          external.ai_center,
          {
            flexDirection: viewRTLStyle,
            marginTop: windowHeight(15),
            paddingLeft: windowWidth(9),
            marginRight: windowWidth(15),
          },
        ]}>


        <View
          style={[
            styles.phoneNumberInput,
            {
              width: width || windowWidth(350),
              backgroundColor: color.whiteColor,
              borderRadius: windowHeight(20),
              borderWidth: 0.8,
              borderColor: color.darkGrey1,
              elevation: 5,
              height: windowHeight(53),
            },
          ]}>
          <TextInput
            style={[
              {
                color: color.blackColor,
                minHeight: windowHeight(55),
                fontSize: windowHeight(20),
                height: windowHeight(48),
                paddingRight: 20,
              },
            ]}
            placeholderTextColor={color.lightRed}
            placeholder={t('enterPhone')}
            keyboardType="phone-pad"
            onChangeText={handlePhoneInputChange}
            maxLength={14}
            value={phoneNumber}
            cursorColor={color.red}
            selectionColor={color.red}
          />
        </View>
      </View>

      {!isValid && (
        <Text style={[styles.invalidPhoneNumber]}>
          {t('auth.invalidPhoneFormat')}
        </Text>
      )}
    </View>
  );
};

export default CountryCodeContainer;
