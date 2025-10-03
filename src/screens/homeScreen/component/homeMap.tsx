import React, {useCallback, useEffect, useRef, useState} from 'react';
import {View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import MapView, {PROVIDER_GOOGLE, Marker, Circle} from 'react-native-maps';
import darkMapStyle from '../../../screens/darkMapStyle';
import {useValues} from '../../../../App';
import {windowHeight, windowWidth} from '../../../themes/appConstant';
import Images from '../../../utils/images';
import api from '../../../api/axiosAPI';
import color from '../../../themes/appColors';
import {getData} from '../../../utils/asyncStorage';
import {useFocusEffect} from '@react-navigation/native';
import {useWebSocket} from '../../../utils/webSocketContext';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface Car {
  driverId: any;
  latitude: number;
  longitude: number;
  rotationDegree: number;
}

const HomeMap: React.FC<{initialRegion: any}> = ({initialRegion}) => {
  const {isDark} = useValues();
  const mapRef = useRef<MapView>(null);
  const mapCustomStyle = isDark ? darkMapStyle : undefined;

  const [mapInitialRegion, setMapInitialRegion] = useState({
    latitude: 9.01522,
    longitude: 38.75,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const {isConnected, lastMessage, sendMessage, setLastMessage, nearByDrivers} =
    useWebSocket();
  const [carData, setCarData] = useState<Car[]>([]);

  useEffect(() => {
    const fetchCarData = async () => {
      const CarDataFromFCM = nearByDrivers || [];
      setCarData(
        CarDataFromFCM.map((car: any) => ({
          driverId: car.driverId,
          latitude: car.latitude,
          longitude: car.longitude,
          rotationDegree: car.rotationDegree,
        })),
      );
    };

    fetchCarData();
  }, [nearByDrivers]);
  // useEffect(() => {
  //   if (nearByDrivers) {
  //     const fetchCarData = async () => {
  //       const CarDataFromFCM = nearByDrivers || [];
  //       setCarData(
  //         CarDataFromFCM.map((car: any) => ({
  //           driverId: car.driverId,
  //           latitude: car.latitude,
  //           longitude: car.longitude,
  //           rotationDegree: car.rotationDegree,
  //         })),
  //       );
  //     };

  //     fetchCarData();
  //   }
  // }, [nearByDrivers]);

  const [offlineLocationSent, setOfflineLocationSent] = useState(false);
  const [onlineLocationSent, setOnlineLocationSent] = useState(false);

  const sendOfflineStatusToServer = async () => {
    try {
      const userDataString = await getData('user');
      const userId = userDataString ? JSON.parse(userDataString) : null;
      const response = await api.post('/api/v1/gateway/updateLocation', {
        longitude: initialRegion?.longitude,
        latitude: initialRegion?.latitude,
        userUUID: userId.id,
        userType: 'PASSENGER',
        userStatus: 'OFFLINE',
      });

      setOfflineLocationSent(true);
    } catch (error: any) {
      if (error.message === 'Network error - please check your connection') {
        setOfflineLocationSent(false);
      }
      console.error('Error sending offline status:', error);
    }
  };

  const sendLocationToServer = async (latitude: any, longitude: any) => {
    if (!initialRegion) {
      return;
    }
    try {
      const userDataString = await getData('user');
      const userData = userDataString ? JSON.parse(userDataString) : null;
      await api.post('/api/v1/gateway/updateLocation', {
        longitude,
        latitude,
        userUUID: userData.id,
        userType: 'PASSENGER',
        userStatus: 'ONLINE',
      });

      setOnlineLocationSent(true);
    } catch (error) {
      setOnlineLocationSent(false);
      console.error('Error sending locationur:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (!onlineLocationSent) {
        sendLocationToServer(initialRegion?.latitude, initialRegion?.longitude);
      }

      return () => {
        if (!offlineLocationSent) {
          sendOfflineStatusToServer();
        }
      };
    }, [initialRegion, onlineLocationSent, offlineLocationSent]),
  );

  const [imageLoaded, setImageLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setImageLoaded(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (initialRegion) {
      setMapInitialRegion({
        latitude: initialRegion.latitude,
        longitude: initialRegion.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });

      mapRef.current?.animateCamera(
        {
          center: {
            latitude: initialRegion.latitude,
            longitude: initialRegion.longitude,
          },
          zoom: 17,
          heading: 0,
          pitch: 0,
        },
        {
          duration: 1000,
        },
      );
    }
  }, [initialRegion]);

  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');
  const centerUserLocation = () => {
    const {latitude, longitude} = mapInitialRegion;

    mapRef.current?.animateCamera({
      center: {latitude, longitude},
      zoom: 17,
    });
  };

  const toggleMapType = () => {
    setMapType(prevMapType =>
      prevMapType === 'standard' ? 'satellite' : 'standard',
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={centerUserLocation}
        style={{
          position: 'absolute',
          zIndex: 1,
          top: windowHeight(100),
          right: 14,
          backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,
          elevation: 5,
          padding: 5,
        }}>
        {/* <Image
          source={Images.dropOffLocationIcon}
          style={{ height: windowHeight(35), width: windowWidth(35) }}
        /> */}
        <MaterialIcons name="gps-fixed" size={20} color={color.red} />
      </TouchableOpacity>
      <MapView
        key={isDark ? 'dark-mode' : 'light-mode'}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        mapType={mapType}
        customMapStyle={mapCustomStyle}
        initialRegion={mapInitialRegion}
        rotateEnabled={false}
        showsBuildings={false}
        ref={mapRef}>
        {initialRegion && (
          <>
            <View style={[{width: windowWidth(10), height: windowWidth(10)}]}>
              <Marker
                tracksViewChanges={imageLoaded ? false : true}
                coordinate={{
                  latitude: initialRegion.latitude,
                  longitude: initialRegion.longitude,
                }}>
                <View style={styles.userLocationMarker} />
              </Marker>
              {carData.map(car => (
                <Marker
                  key={car.driverId}
                  // tracksViewChanges={imageLoaded ? false : true}
                  anchor={{x: 0.5, y: 0.5}}
                  coordinate={{
                    latitude: car.latitude,
                    longitude: car.longitude,
                  }}>
                  {/* Custom marker image */}
                  <View style={[{width: windowWidth(50)}]}>
                    <Image
                      source={Images.homeMapCar}
                      style={[
                        {
                          width: 40,
                          height: 40,
                          resizeMode: 'contain',
                          transform: [{rotate: `${car.rotationDegree}deg`}],
                        },
                      ]}
                    />
                  </View>
                </Marker>
              ))}
            </View>
            <Circle
              center={{
                latitude: initialRegion.latitude,
                longitude: initialRegion.longitude,
              }}
              // radius={50}
              radius={initialRegion.accuracy || 5}
              strokeColor="rgba(255, 0, 0, 0.05)"
              fillColor="rgba(255, 0, 0, 0.05)"
              strokeWidth={0.3}
            />
          </>
        )}
        {/* Render car markers */}
        {carData.map(car => (
          <Marker
            key={car.driverId}
            tracksViewChanges={imageLoaded ? false : true}
            anchor={{x: 0.5, y: 0.5}}
            coordinate={{
              latitude: car.latitude,
              longitude: car.longitude,
            }}>
            {/* Custom marker image */}
            <View style={[{width: windowWidth(50)}]}>
              <Image
                source={Images.homeMapCar}
                style={[
                  styles.carImage,
                  {
                    transform: [{rotate: `${car.rotationDegree}deg`}],
                  },
                ]}
              />
            </View>
          </Marker>
        ))}
      </MapView>
      <TouchableOpacity
        onPress={toggleMapType}
        style={{
          position: 'absolute',
          zIndex: 1,
          top: windowHeight(160),
          right: 14,
          elevation: 5,
          backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,
          padding: 5,
          paddingHorizontal: 7,
        }}>
        <Icon name="globe" color={color.red} size={20} />
        {/* <Image
          source={Images.Globe}
          style={{
            height: windowHeight(35),
            width: windowWidth(35),
            resizeMode: 'contain',
          }}
        /> */}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  map: {
    flex: 1,
  },
  userLocationMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: color.whiteColor,
    borderWidth: 3,
    backgroundColor: color.red,
  },
  carImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  floatingButton: {
    position: 'absolute',
    top: windowHeight(40),
    right: 14,
    // backgroundColor: color.red,
    width: 33,
    height: 33,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    zIndex: 100,
  },
});

export default HomeMap;
