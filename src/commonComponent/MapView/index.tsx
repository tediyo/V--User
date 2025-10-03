import React, {useEffect, useRef, useState} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import MapView, {LatLng, Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import {useValues} from '../../../App';
import darkMapStyle from '../../screens/darkMapStyle';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import fonts from '../../themes/appFonts';
import Images from '../../utils/images';
import lightMapStyle from '../../screens/darkMapStyle/ligthMapStyle';
import {external} from '../../styles/externalStyle';
import {useGoogleApiKey} from '../../utils/GoogleApiKeyContext';
import Geolocation from '@react-native-community/geolocation';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import CircleButton from '../circleButton';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface response {
  mapKey: string;
  defaultCurrency: number;
  driverDistance: Number;
}

interface MapProps {
  pickupLocation: string;
  stops: string[];
  dropoffLocation: string;
  onDistanceChange: (distance: number) => void;
  onDurationChange: (duration: number) => void;
}
type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;
const Map: React.FC<MapProps> = ({
  pickupLocation,
  stops,
  dropoffLocation,
  onDistanceChange,
  onDurationChange,
}) => {
  const {isDark} = useValues();
  const mapRef = useRef<MapView>(null);
  const [coordinates, setCoordinates] = useState<LatLng[]>([]);
  const [showDirections, setShowDirections] = useState(false);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const mapCustomStyle = isDark ? darkMapStyle : undefined;
  const {goBack} = useNavigation<ProfileScreenProps>();

  const {googleApiKey} = useGoogleApiKey();

  const fetchCoordinates = async (address: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address,
        )}&key=${googleApiKey}`,
      );
      const data = await response.json();
      if (data?.results.length > 0) {
        const {lat, lng} = data.results[0].geometry.location;
        return {latitude: lat, longitude: lng};
      }
      return null;
    } catch (error) {
      console.error('Error fetching coordinates:', error);
      return null;
    }
  };

  
  const [imageLoaded, setImageLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setImageLoaded(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchAllCoordinates = async () => {
      setCoordinates([]);
      const locations = [pickupLocation, ...stops, dropoffLocation];
      const coords = await Promise.all(
        locations.map(address => fetchCoordinates(address)),
      );

      const validCoords = coords.filter(coord => coord !== null) as LatLng[];
      setCoordinates(validCoords);
      setShowDirections(validCoords?.length > 1);

      if (validCoords?.length > 0 && mapRef.current) {
        mapRef.current.fitToCoordinates(validCoords, {
          edgePadding: {top: 100, right: 100, bottom: 400, left: 100},
        });
      }
    };

    if (pickupLocation || dropoffLocation || stops.length) {
      fetchAllCoordinates();
    }
  }, [pickupLocation, stops, dropoffLocation]);

  const waypoints = coordinates.length > 2 ? coordinates.slice(1, -1) : [];
  if (waypoints.length > 23) {
    console.warn('Number of waypoints exceeds limit.');
  }

  const traceRouteOnReady = (args: any) => {
    if (args) {
      setDistance(args.distance);
      setDuration(args.duration);
      onDistanceChange(args.distance);
      onDurationChange(args.duration);
    }
  };
  const camera = {
    center: {
      latitude: 9.03,
      longitude: 38.74,
    },
    zoom: 18,
    pitch: 20,
    heading: 0,
    altitude: 0,
  };
  const traceRouteOnError = (error: any) => {
    if (error.message.includes('ZERO_RESULTS')) {
      console.error('No route found between the locations.');
    } else {
      console.error('Error with directions API:', error);
    }
  };

  const [userLocation, setUserLocation] = useState<LatLng | null>(null);

  useEffect(() => {
    // Get the user's current location on component mount
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        setUserLocation({latitude, longitude});
      },
      error => console.error('Error getting current location:', error),
      {enableHighAccuracy: false, timeout: 15000, maximumAge: 10000},
    );
  }, []);

  const centerUserLocation = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          ...userLocation,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        },
        1000,
      );
    }
  };
  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');
  const toggleMapType = () => {
    setMapType(prevMapType =>
      prevMapType === 'standard' ? 'satellite' : 'standard',
    );
  };

  return (
    <View
      style={{
        flex: 1,
        height: '100%',
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      }}>
      <CircleButton
        onPress={goBack}
        color={isDark ? color.darkGrey1 : color.whiteColor}
        IconComponent={() => (
          <Ionicons
            name="arrow-back-outline"
            size={30}
            color={color.blackColor}
          />
        )}
        size={50}
        style={{marginLeft: 25, marginTop: 50, position: 'absolute', zIndex: 2}}
      />

      <TouchableOpacity
        onPress={centerUserLocation}
        style={{
          position: 'absolute',
          zIndex: 200,
          top: 70,
          right: 10,
          backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,
          padding: 5,
          elevation: 6,
        }}>
        {/* <Image
          source={Images.dropOffLocationIcon}
          style={{height: windowHeight(30), width: windowWidth(30)}}
        /> */}
        <MaterialIcons name="gps-fixed" size={20} color={color.red} />
      </TouchableOpacity>
      <MapView
        ref={mapRef}
        key={isDark ? 'dark-mode' : 'light-mode'}
        style={[{flex: 1}]}
        rotateEnabled={false}
        provider={PROVIDER_GOOGLE}
        camera={camera}
        mapType={mapType}
        showsCompass={false}
        initialRegion={{
          latitude: 8.9838,
          longitude: 38.7963,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        customMapStyle={mapCustomStyle}>
        {coordinates.map((coordinate, index) => (
          <Marker
            key={index}
            coordinate={coordinate}
            tracksViewChanges={imageLoaded ? false : true}>
            {index !== coordinates.length - 1 && (
              <View style={styles.circleMarker}>
                <Text style={styles.circleMarkerText}>
                  {index === 0 ? 'A' : index === 1 ? 'B' : 'C'}
                </Text>
              </View>
              // <Image
              //   source={Images.picker}
              //   style={{width: 40, height: 40}}
              //   resizeMode="contain"
              // />
            )}

            {index === coordinates.length - 1 && (
              <View style={styles.customMarker}>
                <Text style={[styles.markerText, {fontSize: fontSizes.FONT8}]}>
                  Drop-Off
                </Text>
                <Text style={styles.markerText}>{distance.toFixed(2)} km</Text>
                <Text style={styles.markerText}>{Math.ceil(duration)} min</Text>
              </View>
            )}
          </Marker>
        ))}
        {showDirections && (
          <MapViewDirections
            origin={coordinates[0]}
            destination={coordinates[coordinates.length - 1]}
            waypoints={waypoints}
            apikey={googleApiKey}
            strokeColor={color.red}
            strokeWidth={3}
            onReady={traceRouteOnReady}
            onError={traceRouteOnError}
          />
        )}
      </MapView>
      <TouchableOpacity
        style={[
          styles.floatingButton,
          {backgroundColor: isDark ? color.darkGrey1 : color.whiteColor},
        ]}
        onPress={toggleMapType}>
        {/* <Image
          source={Images.Globe}
          style={{
            width: windowWidth(45),
            height: windowHeight(45),
            resizeMode: 'cover',
          }}
        /> */}
        <Icon name="globe" color={color.red} size={20} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  customMarker: {
    backgroundColor: color.red,
    padding: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: color.whiteColor,
    elevation: 8,
  },
  markerText: {
    color: color.whiteColor,
    fontFamily: fonts.regular,
    fontSize: fontSizes.FONT16,
  },
  circleMarker: {
    width: 40,
    height: 40,
    backgroundColor: color.red,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: color.whiteColor,
  },
  circleMarkerText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT16,
    fontFamily: fonts.regular,
  },
  floatingButton: {
    position: 'absolute',
    top: 120,
    right: 10,
    padding: 5,
    paddingHorizontal: 7,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.whiteColor,
    elevation: 6,
  },
});

export default Map;
