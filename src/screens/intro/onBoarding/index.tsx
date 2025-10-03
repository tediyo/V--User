import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Swiper from 'react-native-swiper';
import Images from '../../../utils/images';
import {external} from '../../../styles/externalStyle';
import color from '../../../themes/appColors';
import {BackArrow} from '../../../utils/icons';
import {styles} from './styles';
import {slides} from '../../../data/onBoardingData/index';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/types';
import {useValues} from '../../../../App';
import DropDownPicker from 'react-native-dropdown-picker';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

type OnboardingProps = NativeStackNavigationProp<RootStackParamList>;
const Onboarding: React.FC = () => {
  const {navigate} = useNavigation<OnboardingProps>();
  const {i18n} = useTranslation();

  const handleChange = () => {
    navigate('SignIn');
  };
  const {isDark, bgFullStyle, textColorStyle, t, viewRTLStyle} = useValues();
  const imageDarkBottom = isDark ? Images.bgDarkOnboard : Images.bgOnboarding;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('en');
  const swiperRef = useRef<Swiper>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [items, setItems] = useState([
    {
      label: 'English',
      value: 'en',
      icon: () => (
        <Image source={Images.languageImage} style={styles.flagImage} />
      ),
    },
    {
      label: 'Amharic',
      value: 'am',
      icon: () => (
        <Image source={Images.languageImage} style={styles.flagImage} />
      ),
    },
    {
      label: 'Afaan Oromoo',
      value: 'om',
      icon: () => (
        <Image source={Images.languageImage} style={styles.flagImage} />
      ),
    },
    {
      label: 'Arabic',
      value: 'ar',
      icon: () => (
        <Image source={Images.languageImage} style={styles.flagImage} />
      ),
    },
    {
      label: 'French',
      value: 'fr',
      icon: () => (
        <Image source={Images.languageImage} style={styles.flagImage} />
      ),
    },
  ]);

  useEffect(() => {
    i18n
      .changeLanguage(value)
      .catch(err => console.error('Failed to change language', err));
  }, [value]);

  const handleLanguageChange = (selectedValue: string | null) => {
    if (selectedValue) {
      setValue(selectedValue); // Update state with selected value
    }
  };

  // useEffect(() => {
  //   const checkOnboardingStatus = async () => {
  //     const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
  //     if (hasSeenOnboarding === 'true') {
  //       navigate('SignIn');
  //     }
  //   };

  //   checkOnboardingStatus();
  // }, [navigate]);
  // const completeOnboarding = async () => {
  //   await AsyncStorage.setItem('hasSeenOnboarding', 'true');
  //   navigate('SignIn');
  // };

  return (
    <Swiper
      ref={swiperRef}
      scrollEnabled={false}
      activeDotStyle={styles.activeStyle}
      removeClippedSubviews={true}
      onIndexChanged={index => setCurrentIndex(index)}
      paginationStyle={styles.paginationStyle}>
      {slides.map((slide, index) => (
        <View
          style={[styles.slideContainer, {backgroundColor: bgFullStyle}]}
          key={index}>
          <View
            style={[styles.languageContainer, {flexDirection: viewRTLStyle}]}>
            <DropDownPicker
              open={open}
              closeOnBackPressed={true}
              value={value}
              items={items}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setItems}
              onChangeValue={handleLanguageChange}
              dropDownContainerStyle={[
                styles.dropdownManu,
                {backgroundColor: bgFullStyle},
              ]}
              labelStyle={[styles.labelStyle, {color: textColorStyle}]}
              containerStyle={styles.dropdownContainer}
              style={styles.dropdown}
              textStyle={{color: textColorStyle}}
              theme={isDark ? 'DARK' : 'LIGHT'}
            />
            <TouchableOpacity activeOpacity={0.7} onPress={handleChange}>
              <Text style={styles.skipText}>{t('common.skip')}</Text>
            </TouchableOpacity>
          </View>
          <Image style={styles.imageBackground} source={slide.image} />
          <View style={[styles.imageBgView, {backgroundColor: bgFullStyle}]}>
            <ImageBackground style={styles.img} source={imageDarkBottom}>
              <Text style={[styles.title, {color: color.red}]}>
                {t(slide.text)}
              </Text>
              <Text style={[styles.description, external.as_center]}>
                {t('introSlider.description')}
              </Text>
              <TouchableOpacity
                style={styles.backArrow}
                onPress={() => {
                  if (currentIndex === slides.length - 1) {
                    navigate('SignIn');
                  } else if (swiperRef.current) {
                    swiperRef.current.scrollBy(1);
                  }
                }}>
                <BackArrow colors={color.whiteColor} width={16} height={16} />
              </TouchableOpacity>
            </ImageBackground>
          </View>
        </View>
      ))}
    </Swiper>
  );
};

export default Onboarding;
