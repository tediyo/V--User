/**
 * @format
 */

// import {AppRegistry, LogBox} from 'react-native';
// import App from './App';
// import {name as appName} from './app.json';
// import i18n from './src/assets/language';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

// LogBox.ignoreAllLogs();
// AppRegistry.registerComponent(appName, () => App);


/**
 * @format
 */


import { AppRegistry, LogBox, PermissionsAndroid, Platform } from "react-native";
import App from "./App";
import { name as appName } from './app.json'
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification'
import { Linking } from "react-native";
import { Text, TextInput } from "react-native";
import notifee, { AndroidImportance, AndroidStyle, AndroidVisibility, AndroidCategory, AndroidColor, EventType } from '@notifee/react-native';
import { getData, storeData, removeData } from "./src/utils/asyncStorage";
import i18n from './src/assets/language';


Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;
const wantedTypes = [
    'DRIVER_FOUND',
    'DriverArrived',
    'CANCEL_RIDE',
    'TripStarted',
    'EndTrip',
]
messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
    try {
        const type = remoteMessage?.data?.type
        if (wantedTypes.includes(type))
            storeData('currentType', type)
        if (type == 'DRIVER_FOUND') {
            storeData('rideDetail', remoteMessage?.data?.body)
        }
        if (type == 'EndTrip') {
            removeData('rideDetail')
            removeData('currentType')
            removeData('tripStarted')
        }
    } catch (error) {
        console.error("Error canceling ride from index.js: ", error)
    }

    // Handle the message as needed
});


LogBox.ignoreAllLogs();
AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerHeadlessTask('BackgroundLocationTask', () => BackgroundLocationTask);
AppRegistry.registerComponent("FullScreenNotification", () => FullScreenNotification);

