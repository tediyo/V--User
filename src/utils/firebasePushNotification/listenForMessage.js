import messaging from '@react-native-firebase/messaging';
import {getData} from '../asyncStorage';
import api from '../../api/axiosAPI.tsx';

const listenForMessages = () => {

  messaging().onMessage(async remoteMessage => {
    // console.log(remoteMessage);
    // console.info(JSON.parse(remoteMessage.notification?.body));
  });
};
const listenForBackgroundMessage = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    //console.log('Message handled in the background!', remoteMessage);
    // You can also show a notification here if needed
  });
};

const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    console.log(enabled)
  try {
    if (enabled) {
      //console.log('Authorization status:', authStatus);
      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      const user = await getData('user');
      const userInfo = JSON.parse(user);
      const userId = userInfo.id;
      const apiToken = await getData('authToken');
      const data = {
        userId: userId,
        type: 'PASSENGER',
        deviceToken: token,
      };
      const response = await api.post('/api/v1/gateway/fcmTokenUpdate', data);
      //console.log('fcm token response:: ', response);
    }
  } catch (error) {
    console.error('Error sending fcm api request: ', error);
  }
};

const firebaseConfig = {
  apiKey: 'AIzaSyARgImJ2ApNNsLWAWWRCJsNU10Z8eae2Ms', // Updated API key
  authDomain: 'binget-ride-passenger.appspot.com', // Updated Auth domain
  projectId: 'binget-ride-passenger', // Updated Project ID
  storageBucket: 'binget-ride-passenger.appspot.com', // Updated Storage bucket
  messagingSenderId: '115344362355', // Updated Messaging sender ID
  appId: '1:115344362355:android:802becf313b0aad3cc5306', // Updated App ID
};
export {
  listenForMessages,
  listenForBackgroundMessage,
  requestUserPermission,
  firebaseConfig,
};
