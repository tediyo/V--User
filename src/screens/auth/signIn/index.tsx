import {Alert, BackHandler, Text, TouchableOpacity, View} from 'react-native';
import React, {useState, useCallback, useEffect} from 'react';
import {external} from '../../../styles/externalStyle';
import AuthContainer from '../../../components/authComponents/authContainer/index';
import Button from '../../../commonComponent/button/index';
import SocialContainer from './signInComponents/socialContainer/index';
import SignInTextContainer from './signInComponents/signInTextContainer/index';
import CountryCodeContainer from './signInComponents/countryCodeContainer/index';
import NewUserContainer from './signInComponents/newUserContainer/index';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/types';
import {useNavigation} from '@react-navigation/native';
import LinearBorderText from '../../../commonComponent/linearBorderText';
import {useValues} from '../../../../App';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import {phonenumber_starting_digits} from '../../../constant';
import color from '../../../themes/appColors';
import api from '../../../api/axiosAPI.tsx';
import {getData, storeData} from '../../../utils/asyncStorage';
import styles from './styles';
import AlertModal from '../../../components/alertModal';
import Images from '../../../utils/images';
import LoadingModal from '../../../components/loadingModal';
import ExitAppOnDoubleBack from '../../../components/ExitAppOnDoubleBack/index.tsx'

import { SQLiteDatabase } from 'react-native-sqlite-storage';

type SignProps = NativeStackNavigationProp<RootStackParamList>;

const SignIn: React.FC = () => {
  const {navigate} = useNavigation<SignProps>();
  const navigation = useNavigation();
  const {t} = useValues();

  const [phoneNumber, setPhoneNumber] = useState('+251 ');
  const [isValid, setIsValid] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [loadingModal, setLoadingModal] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Signing You In');
  const [showAlertNoConnection, setShowAlertNoConnection] = useState(false);

  useEffect(() => {
    if (phoneNumber.length == 14) {
      const validNumber = validatePhoneNumber();
      if (validNumber) {
        setIsValid(true);
      }
    }
  }, [phoneNumber]);

  useEffect(() => {
    const navigationState: any = navigation.getState();
    const previousRoute = navigationState.routes[navigationState.index - 1];
    const backAction = () => {
      if (previousRoute?.name == 'Drawer') {
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const handlePhoneInputChange = (phoneInput: string) => {
    if (phoneInput.startsWith('+251')) {
      const restOfNumber = phoneInput.slice(4).replace(/[^0-9]/g, '');
      setPhoneNumber('+251 ' + restOfNumber);
    }
  };

  const handleSubmit = async () => {
    let userPhoneNumber = validatePhoneNumber();
    if (isValid && userPhoneNumber) {
      userPhoneNumber = '0' + userPhoneNumber;

      setLoadingModal(true);
      try {
        const response: any = await api.post('/api/v1/user/sendPassengerOtp', {
          phoneNumber: userPhoneNumber,
        });

        if (response?.responseCode != 1) {
          setLoadingModal(false);
          setShowAlert(true);
        } else {
          await storeData('transactionId', response?.transactionId);
          setLoadingModal(false);
          navigate('OtpVerification', {
            PhoneNumber: userPhoneNumber,
            transactionId: response?.transactionId,
          });
        }
      } catch (error) {
        setLoadingModal(false);
        setShowAlertNoConnection(true);
        console.error('Error in sign in: ', error);
      }
    } else if (!userPhoneNumber) {
      setIsValid(false);
    } else {
      console.error('Invalid Phone Number');
    }
  };

  const validatePhoneNumber = () => {
    const userPhoneNumber = phoneNumber.slice(5);

    if (userPhoneNumber) {
      const firstDigit = userPhoneNumber.charAt(0);

      if (
        phonenumber_starting_digits.includes(firstDigit) &&
        userPhoneNumber.length == 9
      ) {
        setIsValid(true);
        return userPhoneNumber;
      } else {
        setIsValid(false);
        return null;
      }
    }
  };

  return (
    <AuthContainer
      topSpace={windowHeight(0)}
      imageShow={false}
      imageSource={Images.phoneImage}
      imageHeight={'85%'}
      // imageWidth={'95%'}
      imagePositionLeft={windowWidth(-40)}
      imagePositionTop={windowHeight(-10)}
      backGroundImage={Images.signInBG}
      height={windowHeight(466)}
      container={
        <View>
          <SignInTextContainer />
          <View>
            <CountryCodeContainer
              width={windowWidth(300)}
              phoneNumber={phoneNumber}
              isValid={isValid}
              handlePhoneInputChange={handlePhoneInputChange}
            />

            <View style={[styles.buttonContainer]}>
              <Button
                title={t('auth.getOtp')}
                onPress={handleSubmit}
                width={windowWidth(237)}
                textColor={color.whiteColor}
                backgroundColor={color.lightRed}
                height={windowHeight(46)}
                fontSize={fontSizes.FONT24}
              />
            </View>
            <NewUserContainer />
            {/* <LinearBorderText />
            <SocialContainer /> */}
            <View style={{height: windowHeight(160)}} />
          </View>

          <AlertModal
            showModal={showAlert}
            onPressOk={() => {
              setShowAlert(false);
              setLoadingModal(false);
            }}
            alertMessage={
              'This phone number is not registered! Try Signing Up.'
            }
            header={'Information'}
          />
          <AlertModal
            showModal={showAlertNoConnection}
            onPressOk={() => {
              setShowAlertNoConnection(false);
              setLoadingModal(false);
            }}
            alertMessage={
              'Connection Error. Please check you internet connection.'
            }
            header={'Information'}
          />
          <ExitAppOnDoubleBack />
          <LoadingModal
            showModal={loadingModal}
            onPress={() => {
              setLoadingModal(false);
            }}
            loadingMessage={loadingMessage}
          />
        </View>
      }
    />
  );
};

export default SignIn;
