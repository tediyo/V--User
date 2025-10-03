import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './types';
import SignIn from '../screens/auth/signIn/index';
import OtpVerification from '../screens/auth/otpVerification/index';
import SignUp from '../screens/auth/signUp/index';
import LocationScreen from '../screens/locationScreen/index';
import AddNewLocation from '../screens/addNewLocation/index';
import AddNewLocationManual from '../screens/addNewLocation/AddNewLocationManual';
import Map from '../commonComponent/MapView/index'; //Map Importing
import Notifications from '../screens/notificationScreen/index';
import EmptyNotification from '../screens/emptyScreen/notificationScreen/index';
import HomeScreen from '../screens/homeScreen/index';
import DateTimeSchedule from '../screens/dateTimeSchedule/index';
import EditProfile from '../screens/bottomTab/profileTab/editProfile/index';
import BankDetail from '../screens/bottomTab/profileTab/bankDetailScreen/index';
import PromoCodeScreen from '../screens/bottomTab/profileTab/promoCode/index';
import SavedLocation from '../screens/bottomTab/profileTab/savedLocation/index';

import AppPageScreen from '../screens/bottomTab/profileTab/appPageScreen/index';
import CompleteRideScreen from '../screens/bottomTab/myRide/completeRideScreen/index';
import CancelRideScreen from '../screens/bottomTab/myRide/cancelRide/index';
import PendingRideScreen from '../screens/bottomTab/myRide/pendingRideScreen/index';
import RideAccepted from '../screens/bottomTab/myRide/RideAccepted/index';
import SelectRide from '../screens/bottomTab/category/selectRide/index';
import DriverDetails from '../screens/bottomTab/category/driverDetails/index';
import FindingDriver from '../screens/bottomTab/category/findingDriver/index';
import Onboarding from '../screens/intro/onBoarding/index';
import OutStation from '../screens/outStation/index';
import LocationDrop from '../screens/locationDrop/index';
import ChooseRider from '../screens/chooseRider/index';
import AddNewRider from '../screens/chooseRider/addNewRider/index';
import BookRide from '../screens/bookRide/index';
import CancelFare from '../screens/cancelFare/index';
import OnTheWayDetails from '../screens/driverDetail/onTheWayDetails/index';
import DriverInfos from '../screens/driverDetail/driverInfo/index';
import ChatScreen from '../screens/chatScreen/index';
import Splash from '../screens/intro/splash/index';
import RideActive from '../screens/rideActive/index';
import Payment from '../screens/payment';
import Calander from '../screens/homeScreen/component/calander';
import MapScreen from '../screens/addNewLocation/MapScreen';
import MapScreenManual from '../screens/addNewLocation/MapScreenManual';
import CancelRideNoDriverScreen from '../screens/bottomTab/myRide/cancelRideNoDriver';
import CarPick from '../screens/homeScreen/component/carPick';
import {useAuth} from '../utils/AuthContext';
import MyDrawer from './MyDrawer/index';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import EditFavoriteLocation from '../components/homeScreen/headerContainer/favoriteLocation/EditFavoriteLocation';
import WalletComponent from '../screens/bottomTab/profileTab/profileSetting/profileComponent/walletComponent';
import PromoCodeList from '../screens/bottomTab/profileTab/profileSetting/profileComponent/PromoCode';
import WithPhoneNumber from '../screens/auth/withPhoneNumber';
import EndRide from '../screens/endRide';
import ContactUs from '../screens/contactUs';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MyStack: React.FC = () => {
  const {isAuthenticated} = useAuth();

  return (
    // <NavigationContainer>
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="Splash">
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="OtpVerification" component={OtpVerification} />
      <Stack.Screen name="WalletComponent" component={WalletComponent} />
      <Stack.Screen name="PromoCodeList" component={PromoCodeList} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="LocationScreen" component={LocationScreen} />
      <Stack.Screen name="Drawer" component={MyDrawer} />
      <Stack.Screen name="AddNewLocation" component={AddNewLocation} />
      <Stack.Screen name="WithPhoneNumber" component={WithPhoneNumber} />
      <Stack.Screen name="EndRide" component={EndRide} />
      <Stack.Screen
        name="EditFavoriteLocation"
        component={EditFavoriteLocation}
      />
      <Stack.Screen
        name="AddNewLocationManual"
        component={AddNewLocationManual}
      />
      {/* <Stack.Screen name="MyTabs" component={MyTabs} /> */}
      <Stack.Screen name="Map" component={Map} />
      <Stack.Screen name="RideAccepted" component={RideAccepted} />
      <Stack.Screen name="BankDetail" component={BankDetail} />
      <Stack.Screen name="PromoCodeScreen" component={PromoCodeScreen} />
      <Stack.Screen name="SavedLocation" component={SavedLocation} />
      <Stack.Screen name="EmptyNotification" component={EmptyNotification} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="AppPageScreen" component={AppPageScreen} />
      <Stack.Screen name="CompleteRideScreen" component={CompleteRideScreen} />
      <Stack.Screen name="CancelRideScreen" component={CancelRideScreen} />
      <Stack.Screen name="MapScreen" component={MapScreen} />
      <Stack.Screen name="MapScreenManual" component={MapScreenManual} />
      <Stack.Screen name="PendingRideScreen" component={PendingRideScreen} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="DateTimeSchedule" component={DateTimeSchedule} />
      <Stack.Screen name="SelectRide" component={SelectRide} />
      <Stack.Screen name="DriverDetails" component={DriverDetails} />
      <Stack.Screen name="FindingDriver" component={FindingDriver} />
      <Stack.Screen name="OutStation" component={OutStation} />
      <Stack.Screen name="LocationDrop" component={LocationDrop} />
      <Stack.Screen name="ChooseRider" component={ChooseRider} />
      <Stack.Screen name="AddNewRider" component={AddNewRider} />
      <Stack.Screen name="BookRide" component={BookRide} />
      <Stack.Screen name="CancelFare" component={CancelFare} />
      <Stack.Screen name="OnTheWayDetails" component={OnTheWayDetails} />
      <Stack.Screen name="DriverInfos" component={DriverInfos} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="RideActive" component={RideActive} />
      <Stack.Screen name="Payment" component={Payment} />
      <Stack.Screen name="Calander" component={Calander} />
      <Stack.Screen name="CarPick" component={CarPick} />
      <Stack.Screen name="ContactUs" component={ContactUs} />
      <Stack.Screen
        name="CancelRideNoDriverScreen"
        component={CancelRideNoDriverScreen}
      />
    </Stack.Navigator>
    // </NavigationContainer>
  );
};

export default MyStack;
