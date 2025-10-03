import React, { useState, useEffect } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import HeaderContainer from '../../../../commonComponent/headingContainer/index';
import { commonStyles } from '../../../../styles/commonStyle';
import { external } from '../../../../styles/externalStyle';
import SolidLine from '../../../../commonComponent/solidLine/index';
import { BackArrow, ChangeCurrency, ChangeLanguage, DarkTheme, RTL, } from '../../../../utils/icons/index';
import { styles } from './style';
import SwitchComponent from '../../../../commonComponent/switchComponent/index';
import { useValues } from '../../../../../App';
import CommonModal from '../../../../commonComponent/commonModel/index';
import {
  changeCurrencyData,
  changeLanguageData,
} from '../../../../data/changeLanguage/index';
import Button from '../../../../commonComponent/button/index';
import { CustomRadioButton } from '../../../../commonComponent/radioButton/customRadioButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import color from '../../../../themes/appColors';

const AppPageScreen: React.FC = () => {
  const { isRTL, setIsRTL, isDark, setIsDark, textRTLStyle, setCurrPrice, setCurrSymbol, viewRTLStyle, bgFullStyle, textColorStyle, linearColorStyle, imageRTLStyle, t, } = useValues();

  const [selectedCurrency, setSelectedCurrency] = useState('US dollar');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [languageTitle, setLanguageTitle] = useState();
  const [visible, setModelVisible] = useState(false);
  const [visibleTwo, setModelVisibleTwo] = useState(false);
  const [toggles, setToggles] = useState([
    { id: 'toggle4', title: 'appPages.darkTheme', value: isDark, icon: <DarkTheme /> },
    { id: 'toggle5', title: 'appPages.rtl', value: isRTL, icon: <RTL /> },
  ]);
  const [lngValue, setLngValue] = useState();

  const handleToggle = (toggleId: string) => {
    if (toggleId === 'toggle4') {
      setIsDark(prevIsDark => !prevIsDark);
      AsyncStorage.setItem('darkTheme', JSON.stringify(!isDark));
      const dark = isDark.toString();

    }
    if (toggleId === 'toggle5') {
      setIsRTL(prevIsRTL => !prevIsRTL);
      AsyncStorage.setItem('rtl', JSON.stringify(!isRTL));

    }
    setToggles(prevToggles =>
      prevToggles.map(toggle =>
        toggle.id === toggleId ? { ...toggle, value: !toggle.value } : toggle,
      ),
    );
  };


  useEffect(() => {
    const getData = async () => {
      try {
        const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');
        if (selectedLanguage !== null) {
          setSelectedLanguage(selectedLanguage);
          if (selectedLanguage === 'en') {
            setLanguageTitle('English')
          } else if (selectedLanguage === 'ar') {
            setLanguageTitle('العربية')
          } else if (selectedLanguage === 'fr') {
            setLanguageTitle('Français')
          } else if (selectedLanguage === 'es') {
            setLanguageTitle('Español')
          }

          if (selectedLanguage === 'ar') {
            setIsRTL(true);
          }
        } else {
        }
      } catch (error) {
      }
    };
    getData();

  }, []);

  const openModal = () => {
    setModelVisibleTwo(true);
    const getData = async () => {
      try {
        const selectedLanguage = await AsyncStorage.getItem('selectedLanguage');
        if (selectedLanguage !== null) {
          setSelectedLanguage(selectedLanguage);
        } else {
        }
      } catch (error) {
      }
    };
    getData();
  };

  const closeLanguage = () => {
    setModelVisibleTwo(false);
    AsyncStorage.setItem('selectedLanguage', selectedLanguage)
    if (selectedLanguage === 'ar') {
      setIsRTL(true);
    } else {
      setIsRTL(false)
    }
  };

  const closeCurrency = () => {
    setModelVisible(false)
    const selectedOption = changeCurrencyData.find(option => option.title === selectedCurrency);

    if (selectedOption) {
      setCurrPrice(selectedOption.currValue);
      setCurrSymbol(selectedOption.currSymbol);
      setSelectedCurrency(selectedOption.title);
    }
  }

  const openCurrencyModal = () => {
    setModelVisible(true);

    const getData = async () => {
      try {
        const selectedCurrency = await AsyncStorage.getItem('selectedCurrency');

        if (selectedCurrency !== null) {
          setSelectedCurrency(selectedCurrency);
        } else {
        }
      } catch (error) {
        console.error('Error retrieving selected currency:', error);
      }
    };
    getData();
  }

  return (
    <View style={[styles.container, { backgroundColor: linearColorStyle }]}>
      <View style={[styles.headerContainer, { backgroundColor: bgFullStyle }]}>
        <HeaderContainer value={t('settings.appPages')} />
      </View>
      <View style={[styles.appPagesContainer, { backgroundColor: bgFullStyle }]}>
        {toggles.map((toggle, index) => (
          <View key={toggle.id}>
            <View
              style={[styles.listItemContainer, { flexDirection: viewRTLStyle }]}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: linearColorStyle },
                ]}>
                {toggle.icon}
              </View>
              <Text
                style={[
                  styles.listItemText,
                  { color: textColorStyle },
                  { textAlign: textRTLStyle },
                ]}>
                {t(toggle.title)}
              </Text>
              <SwitchComponent
                Enable={toggle.value}
                onPress={() => handleToggle(toggle.id)}
              />
            </View>
            {index !== toggles.length - 1 && (
              <SolidLine color={isDark ? color.darkBorder : color.border} />
            )}
          </View>
        ))}
        <SolidLine color={isDark ? color.darkBorder : color.border} />
        <TouchableOpacity
          onPress={openCurrencyModal}
          style={[styles.listItemContainer, { flexDirection: viewRTLStyle }]}>
          <View
            style={[styles.iconContainer, { backgroundColor: linearColorStyle }]}>
            <ChangeCurrency />
          </View>
          <View style={[external.fg_95]}>
            <Text
              style={[
                styles.listItemText,
                { color: textColorStyle, textAlign: textRTLStyle },
              ]}>
              {t('appPages.changeCurrency')}
            </Text>
            <Text
              style={[
                commonStyles.regularText,
                external.mh_15,
                { textAlign: textRTLStyle },
              ]}>
              {selectedCurrency}
            </Text>
          </View>
          <View style={{ transform: [{ scale: imageRTLStyle }] }}>
            <BackArrow />
          </View>
        </TouchableOpacity>
        <SolidLine color={isDark ? color.darkBorder : color.border} />
        <TouchableOpacity
          onPress={openModal}
          style={[styles.listItemContainer, { flexDirection: viewRTLStyle }]}>
          <View
            style={[styles.iconContainer, { backgroundColor: linearColorStyle }]}>
            <ChangeLanguage />
          </View>
          <View style={[external.fg_95]}>
            <Text
              style={[
                styles.listItemText,
                { color: textColorStyle, textAlign: textRTLStyle },
              ]}>
              {t('appPages.changeLanguage')}
            </Text>
            <Text
              style={[
                commonStyles.regularText,
                external.mh_15,
                { textAlign: textRTLStyle },
              ]}>
              {languageTitle}
            </Text>
          </View>
          <View style={{ transform: [{ scale: imageRTLStyle }] }}>
            <BackArrow />
          </View>
        </TouchableOpacity>

        <CommonModal
          isVisible={visible}
          closeModal={closeCurrency}
          onPress={() => setModelVisible(false)}

          value={
            <View>
              <Text
                style={[
                  commonStyles.mediumTextBlack,
                  external.ti_center,
                  { color: textColorStyle },
                  external.mv_10,
                ]}>
                {t('appPages.changeCurrency')}
              </Text>

              {changeCurrencyData.map(item => {
                return (
                  <View>
                    <View
                      style={[
                        external.ai_center,
                        external.mv_5,
                        { flexDirection: viewRTLStyle }
                      ]}>
                      <Image
                        style={{ width: 40, height: 40 }}
                        source={item.image}
                      />
                      <Text
                        style={[
                          external.mh_10,
                          commonStyles.mediumTextBlack12,
                          external.fg_1,
                          { color: textColorStyle, textAlign: textRTLStyle },
                        ]}>
                        {t(item.title)}
                      </Text>
                      <CustomRadioButton
                        selected={selectedCurrency === t(item.title)}
                        onPress={() => setSelectedCurrency(t(item.title))}
                      />
                    </View>
                    <SolidLine color={isDark ? color.darkBorder : color.border} />
                  </View>
                );
              })}
              <View style={[external.mv_10, external.mt_10]} >
                <Button title={t('common.update')} onPress={closeCurrency} />
              </View>
            </View>
          }
        />

        <CommonModal
          isVisible={visibleTwo}
          closeModal={closeLanguage}
          onPress={() => setModelVisibleTwo(false)}
          value={
            <View>
              <Text
                style={[
                  commonStyles.mediumTextBlack,
                  external.ti_center,
                  { color: textColorStyle },
                  external.mv_10,
                ]}>
                {t('appPages.changeLanguage')}
              </Text>
              {changeLanguageData.map(item => {
                return (
                  <View>
                    <View
                      style={[

                        external.ai_center,
                        external.mv_5,
                        { flexDirection: viewRTLStyle }
                      ]}>
                      <Image
                        style={{ width: 40, height: 40 }}
                        source={item.image}
                      />
                      <Text
                        style={[
                          external.mh_10,
                          commonStyles.mediumTextBlack12,
                          external.fg_1,
                          { color: textColorStyle, textAlign: textRTLStyle },
                        ]}>
                        {t(item.title)}
                      </Text>
                      <CustomRadioButton
                        selected={selectedLanguage === item.lng}
                        onPress={() => {
                          setSelectedLanguage(item.lng);
                          i18n.changeLanguage(item.lng);
                          setLngValue(item.title);
                        }}
                      />
                    </View>
                    <SolidLine color={isDark ? color.darkBorder : color.border} />
                  </View>

                );
              })}
              <View style={[external.mv_10, external.mt_10]}>
                <Button
                  title={t('common.update')}
                  onPress={closeLanguage}
                />
              </View>
            </View>
          }
        />
      </View>
    </View>
  );
};
export default AppPageScreen;