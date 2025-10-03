import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  View,
  StatusBar,
  Alert,
  Platform,
  AppState,
  Linking,
  Modal,
  Text,
  TextInput,
  PushNotificationIOS,
} from 'react-native';
import MyStack from './src/navigation/index';
import { external } from './src/styles/externalStyle';
import {
  imageRTLStyle,
  textRTLStyle,
  viewRTLStyle,
  viewSelfRTLStyle,
} from './src/styles/rtlStyle';
import {
  bgFullStyle,
  iconColorStyle,
  linearColorStyle,
  linearColorStyleTwo,
  textColorStyle,
  bgFullLayout,
  bgContainer,
  ShadowContainer,
} from './src/styles/darkStyle';
import { ThemeContextType } from './src/utils/themeContext';
import { I18nextProvider, useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WebSocketProvider } from './src/utils/webSocketContext';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ProfileProvider } from './src/utils/profileContext';
import IntentLauncher from 'react-native-intent-launcher';

import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';

import i18n from './src/assets/language';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'react-native-localize';

const defaultValues: ThemeContextType = {
  isRTL: false,
  setIsRTL: () => { },
  isDark: false,
  setIsDark: () => { },
  ShadowContainer: '',
  bgContainer: '',
  bgFullLayout: '',
  linearColorStyleTwo: '',
  linearColorStyle: '',
  textColorStyle: '',
  iconColorStyle: '',
  bgFullStyle: '',
  textRTLStyle: '',
  viewRTLStyle: '',
  imageRTLStyle: 0,
  viewSelfRTLStyle: '',
  currSymbol: '',
  setCurrSymbol: () => { },
  currPrice: 0,
  setCurrPrice: () => { },
  t: '',
};

import {
  listenForMessages,
  listenForBackgroundMessage,
  firebaseConfig,
} from './src/utils/firebasePushNotification/listenForMessage';
import firebase from '@react-native-firebase/app';
import { GoogleApiKeyProvider } from './src/utils/GoogleApiKeyContext';
import {
  check,
  PERMISSIONS,
  RESULTS,
  openSettings,
  request,
} from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';
import Geolocation from '@react-native-community/geolocation';
import { Button } from 'react-native-paper';
import AlertModal from './src/components/alertModal';
import { windowHeight } from './src/themes/appConstant';
import { NavigationContainer } from '@react-navigation/native';
import { navigate, navigationRef } from './navRef';
import { NetworkProvider } from './src/utils/NetworkContext';
import Toast from 'react-native-toast-message';
import { getMessaging } from '@react-native-firebase/messaging';
import { GiftedChat } from 'react-native-gifted-chat';
import Splash from './src/screens/intro/splash';
import { types } from './src/utils/pushTypeEnums';
import { getData } from './src/utils/asyncStorage';
export const CommonContext = createContext<ThemeContextType>(defaultValues);

// Disable font scaling globally for Text and TextInput
(Text as any).defaultProps = (Text as any).defaultProps || {};
(Text as any).defaultProps.allowFontScaling = false;

(TextInput as any).defaultProps = (TextInput as any).defaultProps || {};
(TextInput as any).defaultProps.allowFontScaling = false;
function App(): React.JSX.Element {
  const { t } = useTranslation();
  const [isRTL, setIsRTL] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [currSymbol, setCurrSymbolState] = useState('ETB ');
  const [currPrice, setCurrValueState] = useState(1);

  useEffect(() => {
    StatusBar.setBarStyle('light-content');
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    } else {
      firebase.app(); // use if already initialized
    }
    listenForMessages();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      try {
        const darkThemeValue = await AsyncStorage.getItem('darkTheme');
        if (darkThemeValue !== null) {
          setIsDark(JSON.parse(darkThemeValue));
        }

        const languageValue = await AsyncStorage.getItem('language');
        if (languageValue !== null) {
          i18n.changeLanguage(JSON.parse(languageValue)); // Switch the language

        }
      } catch (error) {
        console.error('Error retrieving dark theme value:', error);
      }
    };

    fetch();
  }, []);

  useEffect(() => {
    const fetchRtl = async () => {
      try {
        const rtlValue = await AsyncStorage.getItem('rtl');
        if (rtlValue !== null) {
          setIsRTL(JSON.parse(rtlValue));
        }
      } catch (error) {
        console.error('Error retrieving rtl value:', error);
      }
    };

    fetchRtl();
  }, []);

  useEffect(() => {
    const loadCurrencyFromStorage = async () => {
      try {
        const savedCurrSymbol = await AsyncStorage.getItem('currSymbol');
        const savedCurrValue = await AsyncStorage.getItem('currValue');
        if (savedCurrSymbol && savedCurrValue) {
          setCurrSymbolState(savedCurrSymbol);
          setCurrValueState(parseFloat(savedCurrValue));
        }
      } catch (error) {
        console.error('Error loading currency from storage:', error);
      }
    };
    loadCurrencyFromStorage();

    const loadLanguageFromStorage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('selectedLanguage');
        if (savedLanguage) {
          i18n.changeLanguage(savedLanguage);
        }
      } catch (error) {
        console.error('Error loading language from storage:', error);
      }
    };
    loadLanguageFromStorage();
  }, []);

  const setCurrSymbol = async (symbol: string) => {
    try {
      await AsyncStorage.setItem('currSymbol', symbol);
      setCurrSymbolState(symbol);
    } catch (error) {
      console.error('Error setting currSymbol:', error);
    }
  };

  const setCurrPrice = async (value: number) => {
    try {
      await AsyncStorage.setItem('currValue', value.toString());
      setCurrValueState(value);
    } catch (error) {
      console.error('Error setting currValue:', error);
    }
  };

  const contextValues = {
    isRTL,
    setIsRTL,
    isDark,
    setIsDark,
    ShadowContainer: ShadowContainer(isDark),
    bgContainer: bgContainer(isDark),
    bgFullLayout: bgFullLayout(isDark),
    linearColorStyleTwo: linearColorStyleTwo(isDark),
    linearColorStyle: linearColorStyle(isDark),
    textColorStyle: textColorStyle(isDark),
    iconColorStyle: iconColorStyle(isDark),
    bgFullStyle: bgFullStyle(isDark),
    textRTLStyle: textRTLStyle(isRTL),
    viewRTLStyle: viewRTLStyle(isRTL),
    imageRTLStyle: imageRTLStyle(isRTL),
    viewSelfRTLStyle: viewSelfRTLStyle(isRTL),
    currSymbol,
    setCurrSymbol,
    currPrice,
    setCurrPrice,
    t,
  };

  // const [alertShown, setAlertShown] = useState(false); // State to track if alert is shown
  const [isModalVisible, setModalVisible] = useState(false); // State to track modal visibility

  const handleGoToSettings = () => {
    if (Platform.OS === 'android') {
      IntentLauncher.startActivity({
        action: 'android.settings.LOCATION_SOURCE_SETTINGS',
      });
    } else {
      Linking.openURL('App-Prefs:root=LOCATION_SERVICES'); // iOS
    }
  };

  const checkLocationEnabled = async () => {
    const isLocationEnabled = await DeviceInfo.isLocationEnabled();
    if (!isLocationEnabled && !isModalVisible) {
      setModalVisible(true); // Show the modal
    }
    if (isLocationEnabled && isModalVisible) {
      setModalVisible(false);
    }
  };

  useEffect(() => {
    checkLocationEnabled();
    const intervalId = setInterval(() => {
      checkLocationEnabled();
    }, 500); // Check every 5 seconds

    // Re-check location services whenever app becomes active
    const appStateListener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setModalVisible(false);
        checkLocationEnabled();
      }
    });

    // Cleanup on unmount
    return () => {
      clearInterval(intervalId);
      appStateListener.remove();
    };
  }, [isModalVisible]);

  PushNotification.createChannel(
    {
      channelId: 'default-channel', // Use the same ID for sending notifications
      channelName: 'Default Channel',
    },
  );

  // Function to Handle Notification
  const handleNotification = (remoteMessage, navigation) => {
    const checkNotificationStatus = async () => {
      try {
        const status = await getData('notification')
        console.log(status, 'notification')
        if (status && JSON.parse(status) == true) {
          let title = '';
          let message = '';
          let id = 0;
          let notification = true;

          if (!remoteMessage?.notification?.title) {
            const messageType = remoteMessage?.data?.type;

            // Define notification content based on the message type
            if (messageType === types?.acceptedRide) {
              title = 'Request Accepted';
              message = 'Your Trip has been accepted';
              notification = false;
            } else if (messageType === types?.driverArrived) {
              title = 'Driver Arrived';
              message = 'Your Driver has arrived at Your Location';
              notification = false;
            } else if (messageType === types?.tripStarted) {
              title = 'Trip Began';
              message = 'Your Trip has Began';
              notification = false;
            } else if (messageType === types?.endTrip) {
              title = 'Trip Completed';
              message = 'Your Trip is Completed';
              notification = false;
            }
          } else {
            // Use notification payload if title and body are provided
            title = remoteMessage?.notification?.title;
            message = remoteMessage?.notification?.body;
            id = 1;
            notification = true;
          }

          // Trigger a local notification
          if (title) {
            PushNotification.localNotification({
              channelId: 'default-channel',
              title: title,
              message: message,
              id: id,
              notification: notification,
            });
          }
        }
      }
      catch {

      }

    }
    checkNotificationStatus()
  };
  // Listen for Notification Click
  PushNotification.configure({
    onNotification: notification => {
      if (notification.userInteraction) {
        if (notification?.userInfo?.notification) {
        } else {
        }
      }

      // Required on iOS for handling notifications
      // notification.finish && notification.finish(PushNotificationIOS.FetchResult.NoData);
    },
  });

  //forground
  function setupForegroundNotificationHandler() {
    messaging().onMessage(async remoteMessage => {
      handleNotification(remoteMessage);
    });
  }
  setupForegroundNotificationHandler();

  //backdround

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    handleNotification(remoteMessage);
  });

  // Handle when the app is opened from a quit state due to a notification
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
      }
    });

  return (
    <I18nextProvider i18n={i18n}>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
      <GoogleApiKeyProvider>
        <NetworkProvider>
          <WebSocketProvider>
            <NavigationContainer ref={navigationRef}>
              <ProfileProvider activeScreen={navigationRef}>
                <CommonContext.Provider value={contextValues}>
                  <View style={[external.fx_1]}>
                    <MyStack />
                    <Toast />
                  </View>
                </CommonContext.Provider>
              </ProfileProvider>
            </NavigationContainer>
          </WebSocketProvider>
        </NetworkProvider>
      </GoogleApiKeyProvider>
      <AlertModal
        showModal={isModalVisible}
        alertMessage="Please enable location services to use this feature."
        onPressOk={handleGoToSettings}
        header="Location Services Disabled"
        cancelButtonText=""
      />
    </GestureHandlerRootView>
    </I18nextProvider>
  );
}
export const useValues = () => useContext(CommonContext);

export default App;
