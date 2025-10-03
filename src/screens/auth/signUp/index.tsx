import React, {useState} from 'react';
import {View, Alert, Text, Image} from 'react-native';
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
import {windowHeight, windowWidth} from '../../../themes/appConstant';
import {phonenumber_starting_digits} from '../../../constant';
import InputText from '../../../commonComponent/inputText';
import styles from './styles';
import Images from '../../../utils/images/index';
import AlertModal from '../../../components/alertModal';
import images from '../../../utils/images';
import ExitAppOnDoubleBack from '../../../components/ExitAppOnDoubleBack/index.tsx';
import api from '../../../api/axiosAPI.tsx';

// Type definition for navigation
type SignProps = NativeStackNavigationProp<RootStackParamList>;

const SignUp: React.FC = () => {
  const {navigate} = useNavigation<SignProps>();
  const {t} = useValues();
  const [Name, setUserName] = useState('');
  const [PhoneNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [profilePicture, setProfilePicture] = useState('');
  const [kycDetails, setkycDetails] = useState('');
  const [referralId, setReferralId] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isValidName, setIsValidName] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');

  /** */
  const [phoneErrorMessage, setPhoneErrorMessage] = useState('');
  const [emailErrorMessage, setEmailErrorMessage] = useState('');
  const [nameErrorMessage, setNameErrorMessage] = useState('');
  /** */

  const handlePhoneNumberChange = (text: string) => {
    const filteredText = text.replace(/[^0-9]/g, '').slice(0, 9);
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

    if (!Name || !PhoneNumber) {
      setAlertMessage('Please fill all the required fields');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }
    if (!validateName(Name)) {
      setNameErrorMessage('Only letters are allowed');
      // setAlertMessage('Name can only contain letters, spaces, hyphens, and apostrophes.');
      // setAlertHeader('Invalid Name');
      // setShowAlert(true);
      return;
    }

    if (!phoneNumber_Validation) {
      setPhoneErrorMessage(' start with 7 or 9 and 9 digits long');
      // setAlertMessage('Phone number must start with 7 or 9 and be 9 digits long');
      // setAlertHeader('Invalid Phone Number');
      // setShowAlert(true);
      return;
    }

    if (email && !validateEmail(email)) {
      setEmailErrorMessage('Please enter a valid email address');
      //  setAlertMessage( 'Please enter a valid email address');
      //  setAlertHeader('Invalid Email');
      //  setShowAlert(true);

      return;
    }

    try {
      const response = await api.post('/api/v1/user/signup', {
        name: Name,
        phoneNumber: userPhoneNumber,
        email,
        referralId,
        role: 'PASSENGER',
      });
      

      if (response && response.phoneNumber !== 'phoneNumber already exists@') {
        // setAlertMessage('User registered successfully!');
        // setAlertHeader('Success');
        // setShowAlert(true);
        navigate('OtpVerification', {
          PhoneNumber: userPhoneNumber,
          transactionId: response.transactionId,
        });
      } else {
        setAlertMessage('User Already Exists!');
        setShowAlert(true);
        navigate('OtpVerification', {
          PhoneNumber: userPhoneNumber,
          transactionId: response.transactionId,
        });
      }

    } catch (error) {
      console.error('MyError:', error);
      setAlertMessage('User Already Exists!');
      setShowAlert(true);
    }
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

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      setIsValidEmail(true);
      return true;
    } else {
      setIsValidEmail(false);
      return false;
    }
  };

  return (
    <AuthContainer
      height={windowHeight(615)}
      imageShow={false}
      isSignUpPage={true}
      container={
        <View style={styles.container}>
          {/* <Image source={images.plusSign} style={styles.plusSign} /> */}
          <Image source={images.plusSign} style={styles.plusSign2} />
          <Image source={images.plusSign} style={styles.plusSign3} />
          <AuthText
            title={t('auth.createAccount')}
            // subtitle={t('auth.registerContent')}
            paddingLeft={windowWidth(48)}
            paddingTop={windowHeight(15)}
            //titleStyle={styles.title}
            // subtitleStyle={styles.subtitle}
          />

          <InputText
            title={t('auth.userName')}
            placeholder={t('auth.enterUserName')}
            value={Name}
            onChangeText={text => setUserName(text)}
          />
          <Text
            style={[
              styles.errorText,
              nameErrorMessage ? {opacity: 1} : {opacity: 0},
            ]}>
            {nameErrorMessage || ' '}
          </Text>

          <InputText
            title={t('auth.mobileNumber')}
            placeholder={t('auth.enterMobileNumber')}
            keyboard="phone-pad"
            value={PhoneNumber}
            onChangeText={handlePhoneNumberChange}
            additionalInput={<Text style={styles.countryCode}> +251</Text>}
          />
          <Text
            style={[
              styles.errorText,
              phoneErrorMessage ? {opacity: 1} : {opacity: 0},
            ]}>
            {phoneErrorMessage || ' '}
          </Text>

          <InputText
            title={'Email'}
            placeholder={t('auth.enterEmail')}
            keyboard="email-address"
            value={email}
            onChangeText={text => setEmail(text)}
          />
          <Text
            style={[
              styles.errorText,
              emailErrorMessage ? {opacity: 1} : {opacity: 0},
            ]}>
            {emailErrorMessage || ' '}
          </Text>

          <InputText
            //style={styles.textInput}
            title={'Referral ID'}
            placeholder={t('auth.enterReferralId')}
            value={referralId}
            onChangeText={text => setReferralId(text)}
          />
          <View style={styles.ButtonContainer}>
            <Button
              title={t('auth.signUp')}
              onPress={registerUser}
              textColor={color.whiteColor}
              backgroundColor={color.lightRed}
              borderColor={color.lightRed}
              borderWidth={1}
              height={windowHeight(48)}
              fontSize={24}
              width={windowWidth(227)}
            />
          </View>
          <NewUserComponent
            title={t('auth.alreadyHave')}
            subtitle={t('auth.signIn')}
            onPress={() => navigate('SignIn')}
          />
          <AlertModal
            showModal={showAlert}
            onPressOk={() => {
              setShowAlert(false);
            }}
            alertMessage={alertMessage}
            header={alertHeader}
            backgroundColor={color.whiteColor}
            messageTextColor={color.lightRed}
            headerTextColor={color.lightRed}
            borderColor={color.lightRed}
          />
          <ExitAppOnDoubleBack />
          {/* <View style={styles.errorContainer}>
            {nameErrorMessage ? (
              <Text style={styles.errorText}>{nameErrorMessage}</Text>
            ) : null}
            {phoneErrorMessage ? (
              <Text style={styles.errorText}>{phoneErrorMessage}</Text>
            ) : null}
            {emailErrorMessage ? (
              <Text style={styles.errorText}>{emailErrorMessage}</Text>
            ) : null}
          </View> */}

<View style={styles.contentContainer}>
        <Button title='Get OTP' height={50} onPress={
          ()=>registerUser()
        }/>
</View>
        </View>
        
      }
    />
  );
};

export default SignUp;
