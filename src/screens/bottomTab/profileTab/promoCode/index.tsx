import { ImageBackground, Text, View, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import HeaderContainer from '../../../../commonComponent/headingContainer';
import { promoCodeData } from '../../../../data/promoCodeData';
import Images from '../../../../utils/images';
import Clipboard from '@react-native-clipboard/clipboard';

import { styles } from './style';
import { useValues } from '../../../../../App';
import { external } from '../../../../styles/externalStyle';

const PromoCodeScreen: React.FC = () => {
  const {
    isDark,
    bgFullStyle,
    linearColorStyle,
    textColorStyle,
    viewRTLStyle,
    textRTLStyle,
    t
  } = useValues();
  const bgImage = isDark ? Images.promoCodeList : Images.promoCodeBg;

  const copyToClipboard = (code: string) => {
    Clipboard.setString(code);
  };

  return (
    <View style={[styles.container, { backgroundColor: linearColorStyle }]}>
      <View style={[styles.headerContainer, { backgroundColor: bgFullStyle }]}>
        <HeaderContainer value={'Promo Code List'} />
      </View>
      <View style={[styles.promoCodeContainer]}>
        {promoCodeData.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => copyToClipboard('#ABH452')}>
            <ImageBackground
              resizeMode="contain"
              style={styles.promoCodeImageBackground}
              source={bgImage}>
              <View
                style={[
                  styles.promoCodeValidityContainer,
                  { flexDirection: viewRTLStyle },
                ]}>
                <Text style={[styles.promoCodeText, { color: textColorStyle }]}>
                  {item.discount}
                </Text>
                <View style={styles.promoCodeCodeContainer}>
                  <Text style={styles.promoCodeCodeText}>#ABH452</Text>
                </View>
              </View>
              <Text
                style={[styles.promoCodeSubtitle, { textAlign: textRTLStyle }]}>
                {t(item.subtitle)}
              </Text>
              <View style={styles.dashedLine} />
              <View
                style={[
                  styles.promoCodeValidityContainer,
                  { flexDirection: viewRTLStyle },
                ]}>
                <Text style={styles.promoCodeValidityText}>
                  {t(item.validity)}
                </Text>
                <Text style={[styles.promoCodeValidityText, external.mh_3]}>
                  {':'}
                </Text>
                <Text
                  style={[
                    styles.promoCodeValidityDate,
                    { textAlign: textRTLStyle },
                  ]}>
                  {item.validityDate}
                </Text>
                <Text style={[styles.promoCodeUseNow, { color: textColorStyle }]}>
                  {t(item.useNow)}
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default PromoCodeScreen;
