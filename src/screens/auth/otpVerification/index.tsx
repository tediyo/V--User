import {
  Alert,
  PermissionsAndroid,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AuthText from '../../../components/authComponents/authText';
import AuthContainer from '../../../components/authComponents/authContainer';
import OtpInputs from 'react-native-otp-inputs';
import style from './style';
import color from '../../../themes/appColors';
import appFonts from '../../../themes/appFonts';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import Button from '../../../commonComponent/button';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/types';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {external} from '../../../styles/externalStyle';
import NewUserComponent from '../../../components/authComponents/newUserComponent';
import {useValues} from '../../../../App';
import Clipboard from '@react-native-clipboard/clipboard';
import {RouteParams} from './types';
import {makePostRequest} from '../../../../service/request';
import Images from '../../../utils/images';
import AlertModal from '../../../components/alertModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {requestUserPermission} from '../../../utils/firebasePushNotification/listenForMessage';
import api from '../../../api/axiosAPI';
import LoadingModal from '../../../components/loadingModal';
import RNFS from 'react-native-fs';
import {removeData, storeData} from '../../../utils/asyncStorage';
import {useProfile} from '../../../utils/profileContext';

type ResetProps = NativeStackNavigationProp<RootStackParamList>;
type OtpVerificationRouteProp = RouteProp<RouteParams, 'OtpVerification'>;
type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const OtpVerification: React.FC<RouteParams> = () => {
  const {navigate} = useNavigation<ResetProps>();
  const {goBack} = useNavigation<ProfileScreenProps>();
  const {textColorStyle, bgFullLayout, textRTLStyle, viewRTLStyle, t, isDark} =
    useValues();
  const [otp, setOtp] = useState('');

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('Information');

  const route = useRoute<OtpVerificationRouteProp>();

  const PhoneNumber = route.params.PhoneNumber;
  const initialTransactionId = route.params.transactionId;
  const [transactionId, setTransactionId] = useState(initialTransactionId);
  const [loadingModal, setLoadingModal] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Verifying OTP');
  const {updateProfilePicture} = useProfile();
  const [error, setError] = useState();

  const dbPhone = PhoneNumber;

  useEffect(() => {
    const fetchClipboardOtp = async () => {
      const clipboardContent = await Clipboard.getString();
      if (/^\d{4}$/.test(clipboardContent)) {
        setOtp(clipboardContent);
      }
    };

    fetchClipboardOtp();
  }, [dbPhone]);

  const handleOtpChange = (code: string) => {
    setError();
    setTimeout(() => {
      setOtp(code);
      if (code.length == 4) {
        handleVerifyPress(code);
      }
    }, 0);
  };

  const [timer, setTimer] = useState(120); // Countdown in seconds
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - 1);
      }, 1000);
    } else {
      setIsButtonDisabled(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer]);

  const downloadFile = async (
    url: any,
    fileName: any,
    path: any,
    profileUrl: any,
  ) => {
    const options = {
      fromUrl: url,
      toFile: path,
      background: true,
    };

    try {
      const result = await RNFS.downloadFile(options).promise;
      if (result.statusCode === 200) {

        await removeData('profilePicture');
        await storeData('profilePicture', path);
        await storeData('profileUrl', profileUrl);
        updateProfilePicture(`file://${path}`);
      } else {
        console.error('Download Failed', `Status Code: ${result.statusCode}`);
      }
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleVerifyPress = async (code: string) => {
    setLoadingModal(true);

    try {
      const data = {
        phoneNumber: dbPhone,
        otp: code,
        transactionId: transactionId,
      };

      const response: any = await api.post(
        '/api/v1/user/verifyPassengerOtp',
        data,
      );

      if (response?.responseCode === 1) {
        const {user, token} = response?.responseDescription;

        await AsyncStorage.setItem('user', JSON.stringify(user));
        await AsyncStorage.setItem('authToken', String(token.token));

        await requestUserPermission();

        const profilePicture = user.profilePicture;

        if (profilePicture && profilePicture != '') {
          const fileName = profilePicture.split('/').pop();
          const mimeType = fileName.split('.').pop();
          const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;
          await downloadFile(
            `${process.env.PUBLIC_URL}/api/v1/file/files/${fileName}`,
            fileName,
            path,
            profilePicture,
          );
        }
        setLoadingModal(false);
        navigate('Drawer');
        return;
      } else {
        setError(response.responseMessage);
        setAlertMessage('OTP verification failed. Please try again.');
        setAlertHeader('Error');
        setLoadingModal(false);
        setShowAlert(true);
        return;
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      setAlertMessage('An error occurred while verifying the OTP.');
      setAlertHeader('Error');
      setLoadingModal(false);
      setShowAlert(true);
    }
  };

  const handleResendOtp = async () => {
    setTimer(60);
    setIsButtonDisabled(true);
    setLoadingModal(true);
    setLoadingMessage('Sending OTP');
    setError();

    try {
      const data = {
        phoneNumber: dbPhone,
      };

      const response: any = await api.post(
        '/api/v1/user/sendPassengerOtp',
        data,
      );
      setLoadingModal(true);
      if (response?.responseCode !== 1) {
        setAlertMessage('Failed to resend OTP.');
        setAlertHeader('Error');
        return;
      } else {
        const newTransactionId = response?.transactionId;
        setTransactionId(newTransactionId);
        setAlertMessage('A new OTP has been sent to your phone.');
        setAlertHeader('Success');
      }

      setLoadingModal(false);
      setLoadingMessage('Verifying OTP');
      setShowAlert(true);
    } catch (error) {
      console.error('Error resending OTP: ', error);
      setAlertMessage('An error occurred while resending the OTP.');
      setAlertHeader('Error');
      setLoadingModal(false);
      setLoadingMessage('Verifying OTP');
      setShowAlert(true);
    }
  };
  return (
    <>
      <View
        style={[
          {flex: 1, backgroundColor: isDark ? color.bgDark : color.whiteColor},
        ]}>
        <View
          style={[
            style.wrapper,
            {backgroundColor: isDark ? color.bgDark : color.whiteColor},
          ]}>
          <View
            style={[
              style.BtnAndInputcontainer,
              {backgroundColor: isDark ? color.bgDark : color.whiteColor},
            ]}>
            <Text
              style={{
                marginBottom: 5,
                fontSize: fontSizes.FONT20,
                marginHorizontal: 10,
                marginTop: 50,
                fontWeight: 400,
                color: isDark ? color.whiteColor : color.blackColor,
              }}>
              {t('Verify Your Mobile Number!')}
            </Text>
            <Text
              style={{
                fontSize: fontSizes.FONT16,
                marginHorizontal: 10,
                fontWeight: 300,
                color: isDark ? color.lightgrey2 : color.darkGrey1,
              }}>
              {t(
                `${PhoneNumber}\nYou will receive verification code on telegram`,
              )}
            </Text>
          </View>

          <View style={style.otpAndTimer}>
            <OtpInputs
              inputContainerStyles={[
                {
                  // marginTop: windowHeight(40),
                  // backgroundColor: isDark ? color.whiteColor : color.blackColor,
                  marginHorizontal: windowWidth(23),
                },
              ]}
              handleChange={handleOtpChange}
              numberOfInputs={4}
              inputStyles={[
                style.otpTextInput,
                {
                  color: isDark ? color.whiteColor : color.blackColor,
                  borderColor: isDark ? color.whiteColor : color.blackColor,
                },
              ]}
              selectionColor={color.subtitle}
              autofillFromClipboard={false}
              // defaultValue={otp}
              keyboardType="phone-pad"
              cursorColor={color.red}
            />
            {isButtonDisabled && (
              <Text
                style={{
                  fontSize: fontSizes.FONT16,
                  marginHorizontal: 10,
                  fontWeight: 300,
                  color: isDark ? color.lightgrey2 : color.darkGrey1,
                }}>
                {t(`Resend Code in ${timer} seconds`)}
              </Text>
            )}
            {error && (
              <Text
                style={{
                  marginTop: 10,
                  fontSize: fontSizes.FONT16,
                  marginHorizontal: 10,
                  fontWeight: 300,
                  color: color.alertRed,
                }}>
                {t(error)}
              </Text>
            )}

            {/* <View>
            <AuthText
              title={t('auth.otpVerification')}
              subtitle={t('auth.enter_OTP') + ' ' + dbPhone}
            />
            </View> */}
          </View>
        </View>
        {!isButtonDisabled && (
          <View style={style.contentContainer}>
            <Button
              style={{marginBottom: 25}}
              title="Resend"
              height={50}
              onPress={() => handleResendOtp()}
            />
          </View>
        )}
      </View>
    </>
  );
};

export default OtpVerification;
