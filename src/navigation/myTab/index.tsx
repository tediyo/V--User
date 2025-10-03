import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../../screens/homeScreen';
import ProfileSetting from '../../screens/bottomTab/profileTab/profileSetting';
import RideScreen from '../../screens/bottomTab/myRide';
import CategoryScreen from '../../screens/bottomTab/category';
import color from '../../themes/appColors';
import {Image, Text} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {useValues} from '../../../App';
import Images from '../../utils/images';

const Tab = createBottomTabNavigator();

const MyTabs: React.FC = () => {
  const {isDark} = useValues();
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: [
          {
            height: windowHeight(65),
            paddingBottom: windowHeight(11),
            paddingTop: windowHeight(10),
            borderWidth: windowWidth(0.5),
            borderRadius: windowHeight(30),
            marginHorizontal: windowWidth(20),
            marginVertical: windowHeight(5),
            borderColor: isDark ? color.darkPrimary : color.buttonBg,
            backgroundColor: isDark ? color.darkHeader : color.whiteColor,
          },
        ],
        headerShown: false,
      }}>
      <Tab.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? color.buttonBg : color.regularText,
                fontSize: fontSizes.FONT12,
              }}>
              {'Home'}
            </Text>
          ),
          tabBarIcon: ({focused}) => {
            return (
              <Image
                source={focused ? Images.Homefilled : Images.HomeOutliend}
                style={{
                  width: windowWidth(38),
                  height: windowHeight(38),
                  resizeMode: 'contain',
                }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="CategoryScreen"
        component={CategoryScreen}
        options={{
          tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? color.buttonBg : color.regularText,
                fontSize: fontSizes.FONT12,
              }}>
              {'Services'}
            </Text>
          ),
          tabBarIcon: ({focused}) => {
            return (
              <Image
                source={focused ? Images.SettingFilled : Images.SettingOutliend}
                style={{
                  width: windowWidth(47),
                  height: windowHeight(47),
                  resizeMode: 'contain',
                }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="RideScreen"
        component={RideScreen}
        options={{
          tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? color.buttonBg : color.regularText,
                fontSize: fontSizes.FONT12,
              }}>
              {'Activity'}
            </Text>
          ),
          tabBarIcon: ({focused}) => {
            return (
              <Image
                source={
                  focused ? Images.ActivityFilled : Images.ActivityOutliend
                }
                style={{
                  width: windowWidth(41),
                  height: windowHeight(41),
                  resizeMode: 'contain',
                }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileSetting}
        options={{
          tabBarLabel: ({focused}) => (
            <Text
              style={{
                color: focused ? color.buttonBg : color.regularText,
                fontSize: fontSizes.FONT12,
              }}>
              {'Profile'}
            </Text>
          ),
          tabBarIcon: ({focused}) => {
            return (
              <Image
                source={focused ? Images.profileFilled : Images.ProfileOutlind}
                style={{
                  width: windowWidth(43),
                  height: windowHeight(43),
                  resizeMode: 'contain',
                }}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default MyTabs;
