import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import { AppState, Vibration, View, ImageSourcePropType } from 'react-native';
import {
  useFocusEffect,
  useNavigation,
  useNavigationState,
} from '@react-navigation/native';

import { getData, storeData } from './asyncStorage';
import Images from './images';
import DynamicIsland from '../commonComponent/dynamicIsland';
import { useWebSocket } from './webSocketContext';
import api from '../api/axiosAPI';

interface ProfileContextType {
  profilePicture: string | null | ImageSourcePropType;
  profileInfo: any;
  updateProfilePicture: (
    newPicture: string | null | ImageSourcePropType,
  ) => void;
  updateProfileInfo: (newProfileInfo: any) => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
  activeScreen: any;
}

export const ProfileProvider = ({
  activeScreen,
  children,
}: ProfileProviderProps) => {
  const [profilePicture, setProfilePicture] = useState<
    string | null | ImageSourcePropType
  >(Images.profileUser);
  const [profileInfo, setProfileInfo] = useState<any>();
  const [showIsland, setShowIsland] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);

  const currentRouteName = activeScreen?.getCurrentRoute()?.name;
  const {
    setActiveTrip,
    endTrip,
    driverFound,
    tripStarted,
  } = useWebSocket();
  const [activeRide, setActiveRide] = useState(false)
  const navigation = useNavigation();


  useEffect(() => {
    const checkActiveRide = async () => {
      if (activeScreen?.getCurrentRoute()?.name != 'HomeScreen') {
        3.2
        const mostRecentStatus = await api.get(`/trip/passengerActiveTrip/${user?.id}`)
        const message = mostRecentStatus?.message
        const status = mostRecentStatus?.status

        if (message != null && status != null) {
          if (status == 'trip_began') {
            setShowIsland(true)
            return
          }
        }
      }
    }
    checkActiveRide()

    const unsubscribe = navigation.addListener('state', (e) => {
      if (activeRide && activeScreen?.getCurrentRoute()?.name != 'RideActive' && activeScreen?.getCurrentRoute()?.name != 'ChatScreen') {
        setShowIsland(true)
      } else {
        setShowIsland(false)
      }
    });

    return unsubscribe;
  }, [navigation, activeRide])

  useFocusEffect(
    useCallback(() => {
      initialCheckup();
    }, [appState]),
  );
  useEffect(() => {
    initialCheckup();
  }, [currentRouteName]);

  const initialCheckup = () => {
    const handleAppStateChange = async (nextAppState: any) => {

      // Detect if the app transitions from background to active
      if (nextAppState === 'active') {
        await fetchActiveRide(); // Fetch ride details and handle navigation
      }
      setAppState(nextAppState);
    };


    const fetchActiveRide = async () => {
      try {
        const userInfo = await getData('user');
        if (userInfo) {
          const user = JSON.parse(userInfo);
          const mostRecentStatus = await api.get(`/trip/passengerActiveTrip/${user?.id}`)
          const message = mostRecentStatus?.message
          const status = mostRecentStatus?.status

          if (message != null && status != null) {
            storeData('rideDetail', message);
            if (status == 'trip_began') {
              setActiveRide(true)
              if (check()) {
                navigation.navigate('RideActive', {
                  rideDetail: message
                });
              }

              return
            }
            else if (status == 'trip_accepted') {
              navigation.navigate('RideAccepted', {
                rideDetail: message,
              });
              return
            }
            else if (status == 'driver_arrived') {
              navigation.navigate('RideAccepted', {
                rideDetail: message,
              });
              return
            }
          }
          else {
            if (activeScreen?.getCurrentRoute()?.name == 'Splash') {
              setActiveRide(false);
              navigation.navigate('Drawer');
              return
            }
            else if (activeScreen?.getCurrentRoute()?.name == 'RideActive') {
              if (status != 'trip_began') {
                setActiveRide(false);
                navigation.navigate('Drawer');
                return
              }

            }
            else if (activeScreen?.getCurrentRoute()?.name == 'RideAccepted') {
              setActiveRide(false);
              navigation.navigate('Drawer');
              return

            }

          }

        }
      } catch (error: any) {
        console.error('Error fetching active rides:', error.message);
      }
    };

    const check = () => {
      if (
        activeScreen?.getCurrentRoute()?.name == 'Splash' ||
        activeScreen?.getCurrentRoute()?.name == 'HomeScreen' ||
        activeScreen?.getCurrentRoute()?.name == 'RideAccepted'
      ) {
        return true;
      }
      return false;
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => subscription.remove();
  };
  // Handle Trip End
  useEffect(() => {
    if (endTrip) {
      setShowIsland(false);
      setActiveTrip();
      setActiveRide()
      storeData('currentType', 'EndTrip');
      navigation.navigate('EndRide', { trip: endTrip });
    }
  }, [endTrip]);

  // Handle Driver Found
  useEffect(() => {
    if (driverFound) {
      Vibration.vibrate(50);
      storeData('currentType', 'DRIVER_FOUND');
      navigation.navigate('RideAccepted', { rideDetail: driverFound });
    }
  }, [driverFound]);

  useEffect(() => {

  }, [tripStarted])

  // Fetch Profile Picture
  useEffect(() => {
    const fetchProfilePicture = async () => {
      const profilePicturePath = await getData('profilePicture');
      setProfilePicture(
        profilePicturePath
          ? `file://${profilePicturePath}`
          : Images.profileUser,
      );
    };

    const fetchProfileInfo = async () => {
      try {
        const userInfo = await getData('user');
        if (userInfo) {
          const user = JSON.parse(userInfo);
          setProfileInfo({ userName: user.name, email: user.email });
        }
      } catch (error: any) {
        console.error('Error fetching profile info:', error.message);
      }
    };

    fetchProfilePicture();
    fetchProfileInfo();
  }, []);

  // Update Profile Picture
  const updateProfilePicture = (
    newPicture: string | null | ImageSourcePropType,
  ) => {
    setProfilePicture(newPicture);
  };

  // Update Profile Info
  const updateProfileInfo = async (newProfileInfo: any) => {
    try {
      setProfileInfo({
        userName: newProfileInfo.userName,
        email: newProfileInfo.email,
        sosPhoneNumber: newProfileInfo.sosPhoneNumber,
      });

      const userInfo = await getData('user');
      const user = JSON.parse(userInfo);
      user.name = newProfileInfo.userName;
      user.email = newProfileInfo.email;
      user.sosPhoneNumber = newProfileInfo.sosPhoneNumber;
      await storeData('user', JSON.stringify(user));
    } catch (error: any) {
      console.error('Error updating profile info:', error.message);
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profilePicture,
        profileInfo,
        updateProfilePicture,
        updateProfileInfo,
      }}>
      <View
        style={{
          position: 'absolute',
          width: '40%',
          alignContent: 'center',
          marginHorizontal: '30%',
        }}>
        {showIsland && <DynamicIsland />}
      </View>
      {children}
    </ProfileContext.Provider>
  );
};

// Custom Hook to Use Profile Context
export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
