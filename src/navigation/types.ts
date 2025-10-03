type LocationDropParams = {
  dropoffLocation?: string;
  pickupLocation?: string;
  addNewStop?: boolean;
};

export type RootStackParamList = {
  MyDrawer: undefined;
  Drawer: undefined;
  Splash: undefined;
  SignIn: undefined;
  EditFavoriteLocation: undefined;
  ForgotPassword: undefined;
  OtpVerification: {PhoneNumber: string; transactionId?: any};
  RestPassword: undefined;
  AddNewLocationManual: {category: string};
  SignUp: undefined;
  LocationScreen: undefined;
  AddNewLocation: undefined;
  Notifications: undefined;
  EmptyNotification: undefined;
  HomeScreen: {selectedLocations?: string[]};
  LocationDrop: LocationDropParams | any;
  CarPick: {
    pickupLocation: string;
    stops: string[];
    dropoffLocation: string;
  };
  DateTimeSchedule: undefined;
  ProfileSetting: undefined;
  EditProfile: undefined;
  PromoCodeScreen: undefined;
  BankDetail: undefined;
  SavedLocation: undefined;
  MyTabs: undefined;
  AppPageScreen: undefined;
  CompleteRideScreen: {rideDetail: any};
  CancelRideScreen: {rideDetail: any};
  PendingRideScreen: {rideDetail: any};
  SelectRide: undefined;
  DriverDetails: undefined;
  FindingDriver: {pickUpLocation: any; dropOffLocation: any; addStops: any};
  Onboarding: undefined;
  OutStation: undefined;
  ChooseRider: undefined;
  BookRide: undefined;
  CancelRide: undefined;
  CancelFare: undefined;
  AddNewRider: undefined;
  OnTheWayDetails: undefined;
  DriverInfos: {rideDetail: any};
  ChatScreen: undefined;
  RideActive: undefined;
  Payment: undefined;
  Calander: undefined;
  CancelRideNoDriverScreen: {rideDetail: any};
  RideAccepted: {rideDetail: any} | undefined;
  WalletComponent: undefined;
  PromoCodeList: undefined;
  WithPhoneNumber:undefined
  EndRide:undefined
  ContactUs:undefined
};
