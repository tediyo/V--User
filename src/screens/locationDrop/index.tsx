import {
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  ImageBackground,
  Image,
  ToastAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Back, History } from '../../utils/icons/index';
import { styles } from './styles';
import { external } from '../../styles/externalStyle';
import color from '../../themes/appColors';
import FavoriteLocation from '../../components/homeScreen/headerContainer/favoriteLocation';
import { recentData } from '../../data/recentData';
import SolidLine from '../../commonComponent/solidLine';
import Button from '../../commonComponent/button';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useValues } from '../../../App';
import LocationInput from './LocationInput';
import Images from '../../utils/images';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { commonStyles } from '../../utils/commonStyle';
import CircleButton from '../../commonComponent/circleButton';
import { openDatabase } from 'react-native-sqlite-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getData } from '../../utils/asyncStorage';
import api from '../../api/axiosAPI';

type LocationDropProps = NativeStackNavigationProp<RootStackParamList>;
type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const LocationDrop: React.FC = () => {
  const { navigate } = useNavigation<LocationDropProps>();
  const { goBack } = useNavigation<ProfileScreenProps>();

  const route = useRoute<RouteProp<RootStackParamList, 'LocationDrop'>>();
  const initialDropoffLocation = route.params?.dropoffLocation;
  const initialpickupLocation = route.params?.pickupLocation;
  const addNewStop = route.params?.addNewStop || false;
  const [dropoffLocation, setDropoffLocation] = useState<string>(
    initialDropoffLocation,
  );
  const [localDropoff, setLocalDropoff] = useState<string>(
    initialDropoffLocation,
  );

  const [pickupLocation, setPickupLocation] = useState();
  const [stops, setStops] = useState<string[]>([]);


  useEffect(() => {
    setPickupLocation(initialpickupLocation)
  }, [initialpickupLocation])

  const handleRecentLocationSelect = (location: string) => {
    setDropoffLocation(location);
    setLocalDropoff(location);
  };
  const handleLocationsUpdated = (
    pickup: string,
    stops: string[],
    dropoff: string,
  ) => {
    setPickupLocation(pickup);
    setStops(stops);
    setDropoffLocation(dropoff);
  };

  const handleFavoriteLocationSelect = async (locationInfo: {
    category: string;
    location: string;
  }) => {
    try {
      const savedLocations = await AsyncStorage.getItem('storedLocations');
      const locationsArray = savedLocations ? JSON.parse(savedLocations) : [];

      const savedLocation = locationsArray.find(
        (item: any) => item.category === locationInfo.category,
      );

      if (savedLocation) {
        const locationToUse = savedLocation.street;

        setDropoffLocation(locationToUse);
        setLocalDropoff(locationToUse);
      } else {
        setDropoffLocation(locationInfo.location);
        setLocalDropoff(locationInfo.location);
      }
    } catch (error) {
      console.error('Error retrieving favorite locations:', error);
    }
  };

  const handleSwipeDown = (event: any) => {
    if (event.nativeEvent.translationY > 50) {
      // Swipe down detection
      goBack();
    }
  };

  // const handleFavoriteLocationSelect = (locationInfo: {
  //   category: string;
  //   location: string;
  // }) => {
  //   setDropoffLocation(locationInfo.location);
  //   setLocalDropoff(locationInfo.location);
  // };

  const { viewRTLStyle, textRTLStyle, t, isDark } = useValues();
  const handlePress = async () => {
    try {
      const userInfo: any = await getData('user');
      const user = await JSON.parse(userInfo);
      const activeRidePesponse = await api.get(
        `/trip/passengerAllTrip/trip_began/${user.id}?pageNumber=0&pageSize=10`,
      );
      if (activeRidePesponse?.length == 0) {
        if (pickupLocation && dropoffLocation) {
          console.log(pickupLocation)
          if(!pickupLocation?.includes('Lat') && !pickupLocation?.includes('Lon')){
            navigate('CarPick', { pickupLocation, stops, dropoffLocation });
          }else{
            ToastAndroid.show(
              'Please fill in pickup location.',
              ToastAndroid.SHORT,
            );
          }
          
        } else {
          ToastAndroid.show(
            'Please fill in both pickup and dropoff locations.',
            ToastAndroid.SHORT,
          );
        }
      } else {
        ToastAndroid.show('You Have Active Trip', ToastAndroid.SHORT);
      }
    } catch (err) {
      console.error(err)
    }

  };
  const isButtonDisabled = !pickupLocation && !dropoffLocation;
  const [dropoffLocationHistory, setDropoffLocationHistory] = useState([]);

  const db = openDatabase({ name: 'LocationsDB.db' });

  useEffect(() => {
    const fetchData = () => {
      db.transaction(tx => {
        tx.executeSql(
          `SELECT * FROM History ORDER BY id DESC LIMIT 10`,
          [],
          (tx, results) => {
            let locations = [];
            for (let i = 0; i < results.rows.length; i++) {
              locations.push(results.rows.item(i));
            }
            setDropoffLocationHistory(locations);
          },
          error => {
            console.error('Error fetching users:', error);
          },
        );
      });
    };
    fetchData();
  }, []);
  return (
    <View
      style={{
        // paddingBottom: windowHeight(175),
        height: windowHeight(2000),
        // ...commonStyles.container
      }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          external.fx_1,
          {
            backgroundColor: isDark ? color.bgDark : color.whiteColor,
            padding: windowHeight(10),
          },
        ]}>
        <View
          style={[
            external.fd_row,
            external.m_10,
            external.js_space,
            { flexDirection: viewRTLStyle },
          ]}>
          <CircleButton
            onPress={goBack}
            color={isDark ? color.darkGrey1 : color.whiteColor}
            IconComponent={() => (
              <Ionicons name="arrow-back" size={30} color={color.blackColor} />
            )}
            size={50} // Adjust size as needed
            style={{ marginLeft: 10, marginTop: 25 }}
          />
        </View>
        <LocationInput
          pickupLocation={pickupLocation}
          onLocationsUpdated={handleLocationsUpdated}
          dropoffLocation={dropoffLocation}
          addNewStop={addNewStop}
        />
        <View style={[{ alignItems: 'center' }]}>
          <FavoriteLocation onSelect={handleFavoriteLocationSelect} />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
          style={[
            {
              width: '85%',
              maxHeight: windowHeight(400),
              height: windowHeight(400),
            },
          ]}>
          <View style={[styles.mapView]}>
            {dropoffLocationHistory.length > 0 ? (
              dropoffLocationHistory.map(item => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleRecentLocationSelect(item.subTitle)}>
                  <View>
                    <View
                      style={[
                        external.pv_10,
                        { flexDirection: viewRTLStyle },
                        styles.spaceing,
                      ]}>
                      <View style={[styles.iconView]}>
                        <History />
                      </View>
                      <View>
                        <Text
                          numberOfLines={1}
                          ellipsizeMode="tail"
                          style={[
                            styles.titleText,
                            {
                              color: isDark
                                ? color.lightGray
                                : color.blackColor,
                              textAlign: textRTLStyle,
                            },
                          ]}>
                          {item.title}
                        </Text>
                        <Text
                          numberOfLines={1}
                          ellipsizeMode="tail"
                          style={[
                            styles.subtitleText,
                            {
                              textAlign: textRTLStyle,
                              color: isDark
                                ? color.lightgrey2
                                : color.darkBorder,
                            },
                          ]}>
                          {item.subTitle}
                        </Text>
                      </View>
                    </View>
                    <View style={external.mh_10}>
                      <SolidLine color={color.lightGray} />
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <></>
            )}
          </View>
        </ScrollView>

        <View
          style={[
            // external.mh_20,
            external.as_center,

            {
              marginTop: windowHeight(30),
              paddingBottom: windowHeight(500),
            },
          ]}>

          <TouchableOpacity
            onPress={handlePress}
            disabled={isButtonDisabled}
            style={{
              width: windowWidth(362),
              height: windowHeight(48),
              backgroundColor: isButtonDisabled ? color.darkGrey : color.red,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 8,
            }}>
            <Text style={{ color: color.whiteColor, fontSize: fontSizes.FONT20 }}>
            {t('confirm')}

            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default LocationDrop;
