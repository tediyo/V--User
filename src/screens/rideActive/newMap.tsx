import React, {useState, useEffect, useRef} from 'react';
import {Image, Linking, TouchableOpacity, View} from 'react-native';
import MapView, {
  AnimatedRegion,
  LatLng,
  Marker,
  Polyline,
} from 'react-native-maps';
import {useWebSocket} from '../../utils/webSocketContext';
import haversine from 'haversine-distance';
import axios from 'axios';
import Images from '../../utils/images';
import CircleButton from '../../commonComponent/circleButton';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {IconButton} from 'react-native-paper';
import {getData} from '../../utils/asyncStorage';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import color from '../../themes/appColors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Geolocation from 'react-native-geolocation-service';
import {useValues} from '../../../App';
import darkMapStyle from '../darkMapStyle';
import ActiveRide from '../bottomTab/myRide/rideStatus/activeRide';
type Location = {
  latitude: number;
  longitude: number;
};

interface RouteTrackerProps {
  dropoff: Location;
  navigation: any;
  onDistanceUpdate: (distance: number) => void;
}

const RouteTracker: React.FC<RouteTrackerProps> = ({
  dropoff,
  navigation,
  onDistanceUpdate,
}) => {
  const [location, setLocation] = useState({
    latitude: 9.005401,
    longitude: 38.763611,
  });
  const {activeTrip} = useWebSocket();
  const [remainingRoute, setRemainingRoute] = useState<LatLng[]>([]);
  const [route, setRoute] = useState<LatLng[]>([]);
  const previousLocations = useRef<Location[]>([]);
  const [traveledDistance, setTraveledDistance] = useState<number>(0);
  const [carHeading, setCarHeading] = useState<number>(0); // New state for car heading
  const mapRef = useRef<MapView>(null);
  const {isDark} = useValues();

  const openGoogleMaps = (latitude: any, longitude: any) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=driving`;
    Linking.openURL(url).catch(err =>
      console.error('Error launching Google Maps', err),
    );
  };
  const fetchInitialRoute = async (
    startLocation: Location,
    destination: Location,
  ) => {
    const routePoints = await fetchRouteFromOSRM(startLocation, destination);
    setRoute(routePoints);
    setRemainingRoute(routePoints);
  };
  const customMapStyle = isDark ? darkMapStyle : undefined;

  const fetchRouteFromOSRM = async (
    origin: LocationType,
    destination: LocationType,
  ) => {
    const url = `http://router.project-osrm.org/route/v1/driving/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=full&geometries=polyline`;

    try {
      const response = await axios.get(url);

      if (response.data.routes) {
        const points = response.data.routes[0].geometry;
        return decodePolyline(points);
      } else {
        console.error('No routes found in OSRM response', response.data);
        return [];
      }
    } catch (error) {
      console.error('Error fetching route from OSRM', error);
      return [];
    }
  };
  // async function getRoutePoints(start: Location, end: Location, key:string): Promise<LatLng[]> {
  //   const { latitude: startLat, longitude: startLng } = start;
  //   const { latitude: endLat, longitude: endLng } = end;
  //   const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${startLat},${startLng}&destination=${endLat},${endLng}&key=${key}`;

  //   try {
  //     const response = await axios.get(url);
  //     const points: LatLng[] = [];

  //     if (response.data.routes.length) {
  //       const route = response.data.routes[0];
  //       const steps = route.legs[0].steps;

  //       steps.forEach((step: any) => {
  //         const path = decodePolyline(step.polyline.points);
  //         points.push(...path);
  //       });
  //     }
  //     return points;
  //   } catch (error) {
  //     console.error('Error fetching route:', error);
  //     return [];
  //   }
  // }
  function decodePolyline(encoded: string): LatLng[] {
    let points: LatLng[] = [];
    let index = 0,
      lat = 0,
      lng = 0;

    while (index < encoded.length) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const deltaLat = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
      lat += deltaLat;

      shift = result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const deltaLng = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
      lng += deltaLng;

      points.push({latitude: lat / 1e5, longitude: lng / 1e5});
    }
    return points;
  }
  useEffect(() => {
    if (activeTrip?.drivers?.latitude && activeTrip?.drivers?.longitude) {
      const latitude = activeTrip?.drivers?.latitude;
      const longitude = activeTrip?.drivers?.longitude;
      setLocation({
        latitude: activeTrip.drivers.latitude,
        longitude: activeTrip.drivers.longitude,
      });
      const startLocation = {
        latitude: activeTrip.drivers.latitude,
        longitude: activeTrip.drivers.longitude,
      };
      markerCoordinate
        .timing({
          latitude,
          longitude,
          duration: 2000, // Animation duration in ms
          useNativeDriver: false, // Set to false for AnimatedRegion
        })
        .start();
      fetchInitialRoute(startLocation, dropoff);
      setTraveledDistance(activeTrip?.drivers?.traveledDistance?.toFixed(1))
      // updateTraveledDistance(startLocation);
    }
  }, [activeTrip]); // Only rerun effect when `lastMessage` changes

  const [SOSnum, setSOSnum] = useState('6221');

  const handleSOSPress = async () => {
    const userDataString = await getData('user');
    const userData = userDataString ? JSON.parse(userDataString) : null;
    setSOSnum('0' + userData.sosPhoneNumber);

    // if (userData.sosPhoneNumber) {
    let phoneURL = `tel:${SOSnum}`;
    Linking.openURL(phoneURL).catch((err: any) =>
      console.error('Error making phone call:', err),
    );
    // }
  };
  const centerUserLocation = () => {
    const {latitude, longitude} = location;

    mapRef.current.animateToRegion(
      {
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.02, // Zoom-level precision
        longitudeDelta: 0.02,
      },
      1000 // Duration in milliseconds
    );
  };

  const markerCoordinate = useRef(
    new AnimatedRegion({
      latitude: location.latitude,
      longitude: location.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }),
  ).current;

  return (
    <View style={{flex: 1}}>
      <CircleButton
        onPress={handleSOSPress}
        IconComponent={() => (
          <MaterialIcons name="sos" size={25} color={color.whiteColor} />
        )}
        size={40}
        color={color.realRed}
        style={{
          right: windowWidth(20),
          top: windowHeight(380),
          position: 'absolute',
          zIndex: 2,
        }}
      />

      <TouchableOpacity
        onPress={centerUserLocation}
        style={{
          position: 'absolute',
          zIndex: 1,
          top: windowHeight(320),
          right: 24,
          backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,
          elevation: 5,
          padding: 5,
        }}>
        <MaterialIcons name="gps-fixed" size={20} color={color.red} />
      </TouchableOpacity>

      <MapView
        style={{flex: 1}}
        key={isDark ? 'dark-mode' : 'light-mode'}
        rotateEnabled={true}
        customMapStyle={customMapStyle}
        region={{
          ...location,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        ref={mapRef}>
        <Marker.Animated
          coordinate={markerCoordinate}
          rotation={activeTrip?.drivers?.rotationDegree} // Apply car rotation'
        >
          <Image
            source={Images.homeMapCar}
            style={{width: 40, height: 40, resizeMode: 'contain'}}
          />
        </Marker.Animated>
        {/* <Marker
          // anchor={{x: 0.5, y: 0.5}}
          coordinate={location}
          rotation={activeTrip?.drivers?.rotationDegree} // Apply car rotation'
        >
          <Image
            source={Images.homeMapCar}
            style={{ width: 40, height: 40, resizeMode: 'contain' }}
          />
        </Marker> */}
        <Marker coordinate={dropoff} title="Dropoff" />
        <Polyline
          coordinates={remainingRoute}
          strokeWidth={3}
          strokeColor="black"
        />
      </MapView>
    </View>
  );
};

export default RouteTracker;
