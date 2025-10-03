import React, {useEffect, useState} from 'react';
import {
  View,
  Alert,
  Text,
  Image,
  BackHandler,
  Linking,
  ToastAndroid,
} from 'react-native';
import AuthContainer from '../../../components/authComponents/authContainer/index';
import AuthText from '../../../components/authComponents/authText';
import Button from '../../../commonComponent/button';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/types';
import {useNavigation} from '@react-navigation/native';
import {external} from '../../../styles/externalStyle';
import NewUserComponent from '../../../components/authComponents/newUserComponent';
import color from '../../../themes/appColors';
import {useValues} from '../../../../App';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import {phonenumber_starting_digits, userName} from '../../../constant';
import InputText from '../../../commonComponent/inputText';
import styles from './styles';
import Images from '../../../utils/images/index';
import AlertModal from '../../../components/alertModal';
import images from '../../../utils/images';
import ExitAppOnDoubleBack from '../../../components/ExitAppOnDoubleBack/index.tsx';
import FloatingLabelInput from '../../../commonComponent/floatingLabelInputProps/index.tsx';
import firestore from '@react-native-firebase/firestore';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import CircleButton from '../../../commonComponent/circleButton/index.tsx';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Clipboard from '@react-native-clipboard/clipboard';
import api from '../../../api/axiosAPI.tsx';
// Type definition for navigation
type SignProps = NativeStackNavigationProp<RootStackParamList>;

const WithPhoneNumber: React.FC = () => {
  const {navigate} = useNavigation<SignProps>();
  const {t, isDark} = useValues();
  const [PhoneNumber, setMobileNumber] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(false);

  /** */
  const [phoneErrorMessage, setPhoneErrorMessage] = useState('');
  /** */
  const [text, setText] = useState('');

  const handlePhoneNumberChange = (text: string) => {
    const filteredText = text.replace(/[^0-9]/g, '').slice(0, 9);
    validatePhoneNumber(filteredText);
    setMobileNumber(filteredText);
  };
  const validateName = (name: string) => {
    const nameRegex = /^[A-Za-z\s'-]+$/;
    if (nameRegex.test(name)) {
      setIsValidName(true);
      return true;
    } else {
      setIsValidName(false);
      return false;
    }
  };

  const registerUser = async () => {
    const phoneNumber_Validation = validatePhoneNumber(PhoneNumber);
    const userPhoneNumber = `0${PhoneNumber}`;

    if (!PhoneNumber) {
      setAlertMessage('Please fill all the required fields');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }

    if (!phoneNumber_Validation) {
      setPhoneErrorMessage(' start with 7 or 9 and 9 digits long');
      // setAlertMessage('Phone number must start with 7 or 9 and be 9 digits long');
      // setAlertHeader('Invalid Phone Number');
      // setShowAlert(true);
      return;
    }

    const payload = {
      // name: 'yeabsira tesfaye',
      phoneNumber: userPhoneNumber,
      email: '',
      portal:2,
      // referralId,
      role: 'PASSENGER',
    };
    let transactionId = '';
    try {
      const response = await api.post('/api/v1/user/signup', payload);
      transactionId = response.transactionId;
    } catch (error) {
      console.error('Signup error',error)
      try {
        const response = await api.post('/api/v1/user/sendPassengerOtp', {
          phoneNumber: userPhoneNumber,
        });
        if (response.responseCode != 1) {
          console.error(response.responseMessage)
          return;
        }
        transactionId = response.transactionId;
      } catch (err) {
        console.error('Login Error',err)
      }
    }
    addUser();
    navigate('OtpVerification', {
      PhoneNumber: userPhoneNumber,
      transactionId: transactionId,
    });
  };

  const validatePhoneNumber = (number: string) => {
    if (number) {
      const firstDigit = number.charAt(0);
      if (
        phonenumber_starting_digits.includes(firstDigit) &&
        number.length === 9
      ) {
        setIsValidPhone(true);
        return true;
      } else {
        setIsValidPhone(false);
        return false;
      }
    }
    setIsValidPhone(false);
    return false;
  };

  const openTelegramBot = async () => {
    const telegramUrl = 'https://t.me/ViaRide_bot';
    try {
      await Linking.openURL(telegramUrl);
    } catch (error) {
      console.error('Failed to open URL:', error);
      Alert.alert('Error', 'An unexpected error occurred.');
    }
  };

  const addUser = async () => {
    try {
      const userInfo = GoogleSignin.getCurrentUser();
      await firestore()
        .collection('UserData')
        .add({
          name: userInfo?.user.name,
          email: userInfo?.user.email,
          phonenumber: `0${PhoneNumber}`,
        });
    } catch (err) {
      console.error(err);
    }
  };
  BackHandler.addEventListener('hardwareBackPress', function () {
    navigate('SignIn');
    return true;
  });

  return (
    <View
      style={[
        styles.BtnAndInputcontainer,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <CircleButton
        onPress={() => navigate('SignIn')}
        color={isDark ? color.darkGrey1 : color.whiteColor}
        IconComponent={() => (
          <Ionicons name="arrow-back" size={30} color={color.blackColor} />
        )}
        size={50}
        style={{
          marginLeft: 0,
          top: 20,
          // position: 'absolute',
          zIndex: 2,
        }}
      />
      <Text
        style={{
          marginBottom: 5,
          fontSize: fontSizes.FONT28,
          marginHorizontal: 10,
          marginTop: 50,
          fontWeight: 400,
          color: isDark ? color.whiteColor : color.blackColor,
        }}>
        {t('Welcome!')}
      </Text>

      <View
        style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: fontSizes.FONT16,
            marginHorizontal: 10,
            fontWeight: 300,
            color: isDark ? color.lightgrey2 : color.darkGrey1,
          }}>
          Subscribe to
        </Text>
        <Button
          title="@ViaRide_bot"
          backgroundColor={color.red}
          style={{paddingHorizontal: 5}}
          height={25}
          width={80}
          fontSize={10}
          onPress={() => openTelegramBot()}
        />
        <Text
          style={{
            fontSize: fontSizes.FONT16,
            marginHorizontal: 10,
            fontWeight: 300,
            color: isDark ? color.lightgrey2 : color.darkGrey1,
          }}>
          to recieve OTP
        </Text>
      </View>

      <Text
        style={{
          fontSize: fontSizes.FONT16,
          marginHorizontal: 10,
          fontWeight: 300,
          color: isDark ? color.lightgrey2 : color.darkGrey1,
          top: 10,
        }}>
        {t('Enter Your Number To Start!')}
      </Text>
      <View style={styles.horizontalContainer}>
        <View style={styles.buttonContainer}>
          <Button
            fontSize={fontSizes.FONT16}
            backgroundColor={isDark ? color.darkGrey1 : color.darkGrey}
            textColor={isDark ? color.lightGray : color.darkGrey1}
            title="+251"
            style={styles.button}
          />
        </View>
        <View style={styles.inputContainer}>
          <FloatingLabelInput
            label="Phone Number"
            value={PhoneNumber}
            onChangeText={handlePhoneNumberChange}
            keyboardType="numeric"
            // placeholder="Enter text"
          />
        </View>
      </View>
      <View style={styles.contentContainer}>
        <Button
          title="Get OTP"
          backgroundColor={isValidPhone ? color.red : color.darkGrey1}
          style={{marginBottom: 25}}
          height={50}
          onPress={() => registerUser()}
        />
      </View>
    </View>
  );
};

export default WithPhoneNumber;
