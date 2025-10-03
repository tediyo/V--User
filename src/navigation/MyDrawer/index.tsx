import React, {useEffect, useState} from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
  DrawerItem,
} from '@react-navigation/drawer';

import HomeScreen from '../../screens/homeScreen';
import ProfileSetting from '../../screens/bottomTab/profileTab/profileSetting';
import RideScreen from '../../screens/bottomTab/myRide';
import CategoryScreen from '../../screens/bottomTab/category';
import color from '../../themes/appColors';
import {
  Image,
  View,
  TouchableOpacity,
  StyleSheet,
  BackHandler,
  Text,
} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {useValues} from '../../../App';
// import Images from '../../utils/images';
import {
  useNavigation,
  DrawerActions,
  useNavigationState,
} from '@react-navigation/native';
import {external} from '../../styles/externalStyle';
import OtpVerification from '../../screens/auth/otpVerification';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {getData} from '../../utils/asyncStorage';
import {useProfile} from '../../utils/profileContext';
import fonts from '../../themes/appFonts';
import WalletComponent from '../../screens/bottomTab/profileTab/profileSetting/profileComponent/walletComponent';
import PromoCodeList from '../../screens/bottomTab/profileTab/profileSetting/profileComponent/PromoCode';
import Notifications from '../../screens/notificationScreen';
import ChatScreen from '../../screens/chatScreen';
import {Shadow} from 'react-native-shadow-2';
import CircleButton from '../../commonComponent/circleButton';
import EditProfile from '../../screens/bottomTab/profileTab/editProfile';
import ContactUs from '../../screens/contactUs';
import RideActive from '../../screens/rideActive';
import FindingDriver from '../../screens/bottomTab/category/findingDriver';
import Images from '../../utils/images';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import api from '../../api/axiosAPI';
import Entypo from 'react-native-vector-icons/Entypo';
import i18n from '../../assets/language';

type DrawerProps = NativeStackNavigationProp<RootStackParamList>;
const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const {isDark, t} = useValues();
  const navigation = useNavigation();
  const {navigate} = useNavigation<DrawerProps>();

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      navigation.dispatch(DrawerActions.closeDrawer());
      await new Promise(resolve => setTimeout(resolve, 500));

      GoogleSignin.signOut();
      i18n.changeLanguage('en'); // Switch the language

      navigate('SignIn');
      
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const [userName, setUserName] = useState<string | undefined>();
  const [userID, setUserID] = useState<any>();
  const [token, setToken] = useState<any>();
  const [phone, setUserphone] = useState<string | undefined>(' ');
  const [imageUri, setImageUri] = useState<any>(null);
  const {profilePicture, updateProfilePicture} = useProfile();
  const [UserRating, setUserRating] = useState(0);
  const [UserRatingby, setUserRatingby] = useState(0);

  useEffect(() => {
    setImageUri()
    const fetchUserData = async () => {
      try {
        const user = await getData('user');
        const Token = await getData('authToken');

        if (user) {
          const userData = JSON.parse(user);
          setUserID(userData.id);
          setUserName(userData.name);

          if (userData.phoneNumber) {
            setUserphone(userData.phoneNumber);
          }
          if (Token) {
            setToken(Token);
            // Fetch user rating after setting userID and token
            await fetchUserRating(userData.id, Token);
          }
        }

        if (profilePicture) {
          setImageUri(profilePicture);
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };

    const fetchUserRating = async (userId: string, token: string) => {
      try {
        const response: any = await api.get(
          `/api/v1/userRatings/rate/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (response) {
          const rating = response.rate;
          const ratedby = response.numberOfRater;
          setUserRating(rating);
          setUserRatingby(ratedby);
        } else {
          console.warn('No rating data found for user.');
        }
      } catch (error) {
        console.error('Failed to fetch user rating:', error);
      }
    };

    fetchUserData();
  }, [updateProfilePicture, profilePicture, UserRating]);

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.headerContainer}>
        <Image
          source={
            imageUri
              ? typeof imageUri == 'number'
                ? imageUri
                : {uri: imageUri}
              : Images.profileUser
          }
          style={{
            ...styles.headerImage,
            backgroundColor: imageUri && 'white',
          }}
        />
        <Text
          style={[
            {
              paddingTop: windowHeight(10),
              color: color.whiteColor,
              fontSize: fontSizes.FONT20,
              fontFamily: fonts.regular,
              fontWeight: '700',
            },
          ]}>
          {userName}
        </Text>
        <Text
          style={[
            {
              color: color.lightGray,
              fontFamily: fonts.regular,
            },
          ]}>
          {phone}
        </Text>
        <Text
          style={[
            {
              color: color.lightgrey2,
              fontFamily: fonts.regular,
              fontSize: fontSizes.FONT13,
            },
          ]}>
          <Entypo name="star" size={20} color={color.Golden} />
          {UserRating.toFixed(1)}({UserRatingby})
        </Text>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label={t("menu.Logout")}
        style={[{marginTop: windowHeight(-75)}]}
        labelStyle={{
          fontSize: fontSizes.FONT15,
          color: isDark ? color.whiteColor : color.blackColor,
        }}
        onPress={handleLogout}
        icon={() => (
          // <Image source={Images.LogOut} style={[styles.icon, {left: 5}]} />
          <MaterialIcons name="logout" size={20} color={color.red} />
        )}
      />
    </DrawerContentScrollView>
  );
};

const MyDrawer: React.FC = () => {
  const navigation = useNavigation();
  const {isDark,t} = useValues();


  return (
    <View
      style={[
        external.fd_row,
        external.fg_1,
        {backgroundColor: 'transparent'},
      ]}>
      <Drawer.Navigator
        drawerContent={props => <CustomDrawerContent {...props} />}
        initialRouteName={'HomeScreen'}
        backBehavior="initialRoute"
        defaultStatus="closed"
        screenOptions={{
          drawerStyle: {
            backgroundColor: isDark ? color.bgDark : color.whiteColor,
            width: windowWidth(300),
          },
          drawerItemStyle: {
            height: windowHeight(53),
            top: windowHeight(-80),
            backgroundColor: isDark ? color.bgDark : color.whiteColor,
          },
          drawerLabelStyle: {
            fontSize: fontSizes.FONT15,
            color: isDark ? color.whiteColor : color.blackColor,
            height: windowHeight(30),
          },
          drawerActiveTintColor: color.whiteColor,
          headerShown: false,
          drawerHideStatusBarOnOpen: false,
        }}>
        <Drawer.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{
            drawerLabel: '',
            headerShown: true,
            headerStyle: {
              backgroundColor: color.whiteColor,
              elevation: 0,
              height: 0,
            },
            headerTitle: '',
            headerLeft: () => (
              <View
                style={{
                  width: windowWidth(180),
                  height: windowHeight(220),
                  justifyContent: 'center',
                  // alignItems: 'flex-start',
                }}>
                <CircleButton
                  color={isDark ? color.darkGrey1 : color.whiteColor}
                  onPress={() =>
                    navigation.dispatch(DrawerActions.toggleDrawer())
                  }
                  IconComponent={() => (
                    <Ionicons
                      name="menu-outline"
                      size={30}
                      color={color.blackColor}
                    />
                  )}
                  size={50}
                  style={{
                    marginLeft: 25,
                    marginTop: 55,
                  }}
                />
              </View>
            ),
            drawerIcon: ({focused}) => '',
            // <MaterialIcons name="home" size={20} color={color.red} />
          }}
        />
        <Drawer.Screen
          name="Profile"
          component={EditProfile}
          options={{
            drawerLabel: t('menu.Profile'),
            drawerIcon: ({focused}) => (
              // <Image
              //   source={focused ? Images.ProfileOutlind : Images.ProfileOutlind}
              //   style={styles.icon}
              // />
              <Ionicons name="person" size={20} color={color.red} />
              // <MaterialIcons name="home" size={30} color={color.red} />
            ),
          }}
        />
        {/* <Drawer.Screen
          name="wallet"
          component={WalletComponent}
          options={{
            drawerLabel: 'Wallet Birr',
            drawerIcon: ({focused}) => (
              // <Image
              //   source={focused ? Images.WalletBirr : Images.WalletBirr}
              //   style={styles.icon}
              // />
              <Ionicons name="wallet" size={20} color={color.red} />
            ),
          }}
        /> */}
        <Drawer.Screen
          name="RideScreen"
          component={RideScreen}
          options={{
            drawerLabel: t('menu.History'),

            drawerIcon: ({focused}) => (
              // <Image
              //   source={
              //     focused ? Images.ActivityOutliend : Images.ActivityOutliend
              //   }
              //   style={styles.icon}
              // />
              <Icon name="history" color={color.red} size={20} />
            ),
          }}
        />
        <Drawer.Screen
          name="Notifications"
          component={Notifications}
          options={{
            drawerLabel: t('menu.Notification'),

            drawerIcon: ({focused}) => (
              // <Image
              //   source={focused ? Images.Notifications : Images.Notifications}
              //   style={styles.icon}
              // />
              <Icon name="bell" color={color.red} size={20} />
            ),
          }}
        />
        <Drawer.Screen
          name="PromoCode"
          component={PromoCodeList}
          options={{
            drawerLabel: t('menu.PromoCode'),

            drawerIcon: ({focused}) => (
              // <Image
              //   source={focused ? Images.PromoCode : Images.PromoCode}
              //   style={styles.icon}
              // />
              <Icon name="tags" color={color.red} size={20} />
            ),
          }}
        />
        <Drawer.Screen
          name="CategoryScreen"
          component={ProfileSetting}
          options={{
            drawerLabel: t('menu.Settings'),

            drawerIcon: ({focused}) => (
              // <Image
              //   source={
              //     focused ? Images.SettingOutliend : Images.SettingOutliend
              //   }
              //   style={[
              //     {
              //       width: windowWidth(30),
              //       height: windowHeight(45),
              //       resizeMode: 'contain',
              //     },
              //   ]}
              // />
              <Ionicons name="settings" size={20} color={color.red} />
            ),
          }}
        />

        <Drawer.Screen
          name="Contact"
          component={ContactUs}
          options={{
            drawerLabel: t('menu.Contact'),

            drawerIcon: ({focused}) => (
              // <Image
              //   source={focused ? Images.ContactUs : Images.ContactUs}
              //   style={styles.icon}
              // />
              <FontAwesome5 name="headset" size={20} color={color.red} />
            ),
          }}
        />
      </Drawer.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    top: -40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: windowHeight(40),
    paddingBottom: windowHeight(20),
    backgroundColor: color.red,
    zIndex: 100,
  },
  headerImage: {
    width: windowWidth(110),
    height: windowHeight(110),
    borderRadius: windowHeight(100),
    resizeMode: 'cover',
  },
  icon: {
    width: windowWidth(30),
    height: windowHeight(30),
    resizeMode: 'contain',
    marginTop: 10,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 30,
    right: 20,
  },
  toggleButton: {
    position: 'absolute',
    top: 20,
    left: windowWidth(325),
  },
  toggleImage: {
    width: windowWidth(70),
    height: windowHeight(70),
    resizeMode: 'contain',
  },
});

export default MyDrawer;
