import React, { useState, useEffect, useRef, Children, useCallback } from 'react';
import {
  View,
  Text,
  Modal,
  BackHandler,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ScrollView,
  SafeAreaView,
  Image,
  TextInput,
  FlatList,
  Dimensions,
  Vibration,
  Easing,
  StyleSheet,
} from 'react-native';
import MapView, { Marker, Circle, Polyline, Polygon } from 'react-native-maps';
import Button from '../../../../commonComponent/button';
import { styles } from './styles';
import { Gps, Location, PickLocation } from '../../../../utils/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import { RouteProp, useFocusEffect } from '@react-navigation/native';
import Images from '../../../../utils/images';
import color from '../../../../themes/appColors';
import AlertModal from '../../../../components/alertModal';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import { external } from '../../../../styles/externalStyle';
import CancelModal from '../../../../components/cancelModal';
import { PendingRideData } from '../../../../data/pendingRideData';
import axios from 'axios';
import { useWebSocket } from '../../../../utils/webSocketContext';
import MapViewDirections from 'react-native-maps-directions';
import { useRoute } from '@react-navigation/native';
import { useValues } from '../../../../../App';
import darkMapStyle from '../../../darkMapStyle';
import lightMapStyle from '../../../darkMapStyle/ligthMapStyle';
import SaveLocationModal from '../../../../components/saveLocationModal';
import { getData, storeData } from '../../../../utils/asyncStorage';
import { AppConstants } from '../../../../utils/appConstants';
import { useGoogleApiKey } from '../../../../utils/GoogleApiKeyContext';
import ExitAppOnDoubleBack from '../../../../components/ExitAppOnDoubleBack';
import SolidLine from '../../../../commonComponent/solidLine';
import { Shadow } from 'react-native-shadow-2';
import { Divider } from 'react-native-paper';
import LoadingModal from '../../../../components/loadingModal';
import CircleButton from '../../../../commonComponent/circleButton';
import MyDrawer from '../../../../navigation/MyDrawer';

import { useNavigation, DrawerActions } from '@react-navigation/native';
import api from '../../../../api/axiosAPI';
import { runOnJS } from 'react-native-reanimated';
type FindingDriverProps = NativeStackNavigationProp<RootStackParamList>;

interface Car {
  driverId: any;
  latitude: number;
  longitude: number;
  rotationDegree: number;
}
// Function to perform reverse geocoding

const FindingDriver: React.FC = () => {
  const { navigate } = useNavigation<FindingDriverProps>();
  const [inputFields, setInputFields] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([
    '',
    '',
  ]);
  const [cancelReason, setCancelReason] = useState<string | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [activeInputIndex, setActiveInputIndex] = useState<number | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [locationInput, setLocationInput] = useState<any>();
  const [locationData, setLocationData] = useState<any>();
  const [pickUpLocation, setPickUpLocation] = useState<any>();
  const [dropOffLocation, setDropOffLocation] = useState<any>();
  const [showDoneButton, setShowDoneButton] = useState<any>(true);
  const [showCancelAlertModal, setShowCancelAlertModal] = useState(false);
  const [showSaveLocationAlertModal, setShowSaveLocationAlertModal] =
    useState(false);
  const [addLocationModal, setAddLocationModal] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [suggestions, setSuggestions] = useState<any>([]);
  const [markers, setMarkers] = useState<any>();
  const mapRef = useRef<any>(null);
  const [focusedInputIndex, setFocusedInputIndex] = useState<any>(null);
  const [initialRegion, setInitialRegion] = useState<any>();
  const route = useRoute<any>();
  const [pickUpMarker, setPickUpMarker] = useState<any>();
  const [dropOffMarker, setDropOffMarker] = useState<any>();
  const [pickUpLocationName, setPickUpLocationName] = useState<any>();
  const [dropOffLocationName, setDropOffLocationName] = useState<any>();
  const [addStopNames, setAddStopNames] = useState<any>();
  const [markerss, setMarkerrs] = useState<any>();
  const [showSaveLocationModal, setShowSaveLocationModal] = useState(false);
  const { isDark, t } = useValues();
  const mapCustomStyle = isDark ? darkMapStyle : undefined;
  const {
    isConnected,
    lastMessage,
    sendMessage,
    setLastMessage,
    searchingForDriver,
    nearByDrivers,
    noDriverFound,
    driverFound,
    setSearchingForDriver,
    setNearByDrivers,
    setNoDriverFound,
    setDriverFound,
    TRIP_CREATED,
  } = useWebSocket();
  const [savedLocationName, setSavedLocationName] = useState<any>();
  const [savedLocation, setSavedLocation] = useState<any>();
  const [alreadyExistAlert, setAlreadyExistAlert] = useState(false);
  const [showSaveLocationModalAlert, setshowSaveLocationModalAlert] =
    useState(false);
  const [destination, setDestination] = useState<any>();
  const MAX_RETRIES = 5;
  const RETRY_DELAY = 1000;
  const [locatePosition, setLocatePosition] = useState(true);
  const { googleApiKey } = useGoogleApiKey();
  const [noCarsAvaliableModal, setNoCarsAvaliablemodal] = useState(false);
  const [carBusy, setCarsBusy] = useState(false);
  const navigation = useNavigation();
  useEffect(() => {
    setNoDriverFound();
  }, []);

  const reverseGeocode = async (latitude: number, longitude: number) => {
    const apiKey = googleApiKey;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }

    return `Lat: ${latitude}, Lon: ${longitude}`;
  };

  const fetchCoordinates = async (address: string) => {
    try {
      const apiKey = googleApiKey;
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address,
        )}&key=${apiKey}`,
      );
      const data = await response.json();
      if (data?.results.length > 0) {
        const { lat, lng } = data.results[0].geometry.location;
        return { latitude: lat, longitude: lng };
      }
      return null;
    } catch (error) {
      console.error('Error fetching coordinates:', error);
      return null;
    }
  };

  const geocodeAddress = async (address: string) => {
    const apiKey = googleApiKey; // Replace with your API key
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address,
    )}&key=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        return {
          latitude: location.lat,
          longitude: location.lng,
        };
      } else {
        console.error('Geocoding failed:', data.status);
        return null;
      }
    } catch (error) {
      console.error('Error fetching geocoding data:', error);
      return null;
    }
  };

  useEffect(() => {
    if (route?.params?.pickUpLocation.length > 35) {
      const choppedLocation: string =
        route?.params?.pickUpLocation.slice(0, 35) + '...';
      setPickUpLocationName(choppedLocation);
    } else {
      setPickUpLocationName(route?.params?.pickUpLocation);
    }

    if (route?.params?.dropOffLocation.length > 35) {
      const choppedLocation: string =
        route?.params?.dropOffLocation.slice(0, 35) + '...';
      setDropOffLocationName(choppedLocation);
    } else {
      setDropOffLocationName(route?.params?.dropOffLocation);
    }

  }, [pickUpLocationName, dropOffLocationName]);

  useEffect(() => {
    const fetchInitialRegion = async () => {
      try {
        const response = await fetchCoordinates(route?.params.pickUpLocation);
        if (response) {
          setInitialRegion({
            latitude: response?.latitude,
            longitude: response?.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        }
      } catch (error) {
        console.error('Error fetching initial region: ', error);
      }
    };

    fetchInitialRegion();
  }, [route]);

  const fetchCoordinatesWithRetry = useCallback(async (locationName: any) => {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const coordinates = await fetchCoordinates(locationName);
        return coordinates; // Return on success
      } catch (error) {
        console.error(`Attempt ${attempt} failed for ${locationName}:`, error);
        if (attempt === MAX_RETRIES) {
          throw new Error(
            `Failed to fetch coordinates for ${locationName} after ${MAX_RETRIES} attempts.`,
          );
        }
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY)); // Wait before retrying
      }
    }
  }, []);

  const fetchLocations = useCallback(async () => {
    try {
      const pickUp = await fetchCoordinatesWithRetry(pickUpLocationName);
      const dropOff = await fetchCoordinatesWithRetry(dropOffLocationName);
      setPickUpLocation(pickUp);
      setDropOffLocation(dropOff);
      setPickUpMarker(pickUp);
      setDropOffMarker(dropOff);
    } catch (error) {
      console.error('Error setting pick up and drop off locations: ', error);
    }
  }, [fetchCoordinatesWithRetry, pickUpLocationName, dropOffLocationName]);

  useEffect(() => {
    fetchLocations();
  }, [route, fetchLocations, destination]);


  const [offlineLocationSent, setOfflineLocationSent] = useState(false);
  const [onlineLocationSent, setOnlineLocationSent] = useState(false);

  const sendOfflineStatusToServer = async () => {
    try {
      const userDataString = await getData('user');
      const userId = userDataString ? JSON.parse(userDataString) : null;
      await api.post('/api/v1/gateway/updateLocation', {
        longitude: initialRegion?.longitude,
        latitude: initialRegion?.latitude,
        userUUID: userId.id,
        userType: 'PASSENGER',
        userStatus: 'OFFLINE',
      });
      setOfflineLocationSent(true);
    } catch (error: any) {
      console.error(error);
    }
  };

  const sendLocationToServer = async (latitude: any, longitude: any) => {
    if (!initialRegion) {
      return;
    }
    try {
      const userDataString = await getData('user');
      const userData = userDataString ? JSON.parse(userDataString) : null;
      const response = await api.post('/api/v1/gateway/updateLocation', {
        longitude,
        latitude,
        userUUID: userData.id,
        userType: 'PASSENGER',
        userStatus: 'ONLINE',
      });
      setOnlineLocationSent(true);
    } catch (error) {
      setOnlineLocationSent(false);
      console.error('Error sending locatione:', error);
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
  const [carData, setCarData] = useState<Car[]>([]);
  const [modalMessage, setModalMessage] = useState(' ');
  useEffect(() => {
    if (driverFound) {
      Vibration.vibrate(50);
      // navigate('RideAccepted', {
      //   rideDetail: driverFound,
      // });
      setNoDriverFound()
    }
  }, [driverFound]);
  useEffect(() => {
    if (!driverFound && !noDriverFound) {
      if (searchingForDriver) {
        const position = {
          latitude: searchingForDriver?.driver_location.latitude,
          longitude: searchingForDriver?.driver_location.longitude,
        };
        setDestination(position);
      }
    }

  }, [searchingForDriver]);
  useEffect(() => {
    if (!driverFound) {
      if (noDriverFound) {
        setModalMessage(noDriverFound?.responseMessage);
        runOnJS(setNoCarsAvaliablemodal(true));
        setDriverFound();
      }
    }

  }, [noDriverFound]);
  useEffect(() => {
    if (nearByDrivers) {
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
      // setNearByDrivers();
    }
  }, [nearByDrivers]);
  const [showLoading, setShowLoading] = useState(false);
  const [unableCancel, setUnableCancel] = useState(false);

  const handleCancelConfirmation = async () => {
    try {
      const user: any = await getData('user');
      const userInfo = JSON.parse(user);
      const userId: any = userInfo.id;
      const trip_id: any = TRIP_CREATED?.trip_id;

      const data = {
        tripId: trip_id,
        cancelReason: cancelReason,
        type: 'PassengerCanceled_Request',
        user_id: userId,
      };

      setShowLoading(true);
      setShowCancelAlertModal(false);
      const response = await api.post('/api/v1/gateway/tripOperations', data);
      setShowLoading(false);
      navigate('Drawer');
    } catch (error) {
      setShowLoading(false);
      setUnableCancel(true),
        console.error('Error sending cancle request:  ', error);
    }
  };

  const addInputField = () => {
    if (inputFields.length < 2) {
      setInputFields([...inputFields, '']);
    }
  };

  const removeInputField = (index: number) => {
    const newFields = inputFields.filter((_, i) => i !== index);
    const newLocations = selectedLocations.filter((_, i) => i !== index);
    setInputFields(newFields);
    setSelectedLocations(newLocations);
  };

  const openMapForSelection = (index: number) => {
    setActiveInputIndex(index);
    setShowMap(true);
  };

  const handleMapSelect = async () => {
    if (selectedPosition && activeInputIndex !== null) {
      const locationName = await reverseGeocode(
        selectedPosition.latitude,
        selectedPosition.longitude,
      );
      const newLocations = [...selectedLocations];
      newLocations[activeInputIndex] = locationName;
      setSelectedLocations(newLocations);
      setSelectedPosition(null);
      setShowMap(false);
    }
  };

  const handleCancelOrder = () => {
    setCancelReason('reason');
    setShowCancelModal(false);
    // handle the reason to the backend and let the backend to stop sending request and navigate to MyTabs
    setShowCancelAlertModal(true);
  };

  const handleSaveLocation = async () => {
    if (!savedLocationName) {
      setshowSaveLocationModalAlert(true);
      return;
    }

    try {
      const savedLocationsAsync: any = await getData('savedLocations');
      let savedLocationJson: any = [];
      if (savedLocationsAsync) {
        savedLocationJson = await JSON.parse(savedLocationsAsync);
      }

      let alreadySavedLocation = false;
      for (let i = 0; i < savedLocationJson.length; i++) {
        if (
          route?.params?.dropOffLocation == savedLocationJson[i].locationAddress
        ) {
          alreadySavedLocation = true;
          break;
        }
      }

      if (alreadySavedLocation) {
        setAlreadyExistAlert(true);
        setShowSaveLocationModal(false);
        return;
      }

      setShowSaveLocationModal(true);

      const savedLocation = {
        locationAddress: route?.params?.dropOffLocation,
        locationName: savedLocationName || dropOffLocationName,
      };

      savedLocationJson.push(savedLocation);
      await storeData('savedLocations', JSON.stringify(savedLocationJson));
    } catch (error) {
      console.error('Error saving location: ', error);
    }

    setShowSaveLocationModal(false);

    // The code to submit the chosen places (savedLocation) to be saved goes here

    setShowSaveLocationAlertModal(true);
  };

  const handleAddStopSubmission = async () => {
    let addStops: any = [];

    if (selectedLocations[0] == '' && selectedLocations[1] == '') {
      setInputFields([]);
      setSelectedLocations(['', '']);
      setMarkerrs([]);
      return;
    } else if (selectedLocations[0] == '' && selectedLocations[1] != '') {
      addStops.push(selectedLocations[1]);
    } else if (selectedLocations[0] != '' && selectedLocations[1] == '') {
      addStops.push(selectedLocations[0]);
    } else {
      addStops.push(selectedLocations[0], selectedLocations[1]);
    }

    const addStopGeoLocations = await Promise.all(
      addStops.map(async (item: any) => {
        const addStop = await geocodeAddress(item);

        if (addStop) {
          return {
            latitude: addStop.latitude,
            longitude: addStop.longitude,
          };
        } else {
          return null;
        }
      }),
    );

    setMarkerrs(addStopGeoLocations);
    setInputFields([]);
    setSelectedLocations(['', '']);
  };

  const handleOnChangeText = async (input: any, index: number) => {
    const modified: any = selectedLocations.map((location, i) => {
      if (i == index) {
        if (input.length < 3) {
          setSuggestions([]);
        }
        return input;
      }
      return location;
    });

    setSelectedLocations(modified);

    try {
      await fetchPlaces(input);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPlaces = async (input: any) => {
    if (input.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json`,
        {
          params: {
            input,
            key: googleApiKey,
            location: '9.03,38.74',
            radius: 20000,
          },
        },
      );
      setSuggestions(response.data.predictions);
      setDropdownVisible(true);
    } catch (error) {
      console.error('Error fetching locations: ', error);
    }
  };

  const handlePlaceSelectDropDown = (place: any, index: any) => {
    const modified = selectedLocations.map((location, i) => {
      if (i == index) {
        return place.description;
      } else {
        return location;
      }
    });

    setSelectedLocations(modified);
    setSuggestions([]);
  };

  const screenWidth = Dimensions.get('window').width;
  const animation = useRef(new Animated.Value(0)).current;

  const lineAnimation=()=>{
    Animated.loop(
      Animated.timing(animation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ).start();
  }
  useEffect(() => {
    runOnJS(lineAnimation())

  }, [animation, inputFields]);

  const translateXInterpolation = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [-screenWidth, screenWidth],
  });

  const onChangeTextName = (input: any) => {
    setSavedLocationName(input);
  };

  const location = { latitude: 9.03, longitude: 38.74 };

  const AnimatedMapView = Animated.createAnimatedComponent(MapView);
  const AnimatedCircle = Animated.createAnimatedComponent(Circle);
  const AnimatedPolyLine = Animated.createAnimatedComponent(Polyline);

  const center = { latitude: 9.03, longitude: 38.74 };

  const [radius, setRadius] = useState(10);
  const animationCircle = useRef(new Animated.Value(0)).current;
   const animate = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(animationCircle, {
            toValue: 1,
            duration: 2000,
            easing: Easing.linear,
            useNativeDriver: false,
          }),
          Animated.timing(animationCircle, {
            toValue: 0,
            duration: 0,
            easing: Easing.linear,
            useNativeDriver: false,
          }),
        ]),
      ).start();
    };
  useEffect(() => {
 

    if (!destination) {
      runOnJS(animate());
    }
    // Start the animation when the component mounts
  }, [AnimatedCircle, destination]);

  // Interpolate the animated value to map to radius
  const interpolatedRadius = animationCircle.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });


  const animationRoute = useRef(new Animated.Value(0)).current;

  const [routeCoordinates, setRouteCoordinates] = useState<any>([]); //This is where the routes(each line of the total rotute) will be stored

  function reverseArray(arr: any) {
    return arr.slice().reverse();
  }

  const fetchRoute = async () => {
    if (destination) {
      const apiKey = googleApiKey;
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${destination?.latitude},${destination?.longitude}&destination=${pickUpLocation?.latitude},${pickUpLocation?.longitude}&key=${apiKey}`;

      try {
        const response = await axios.get(url);
        const points = response.data.routes[0].overview_polyline.points;
        const coordinates: any = decodePolyline(points);
        const reversedCoord: any = reverseArray(coordinates);

        setRouteCoordinates(reversedCoord);
      } catch (error) {
        console.error('Error fetching the route: ', error);
      }
    }
  };

  const decodePolyline = (t: any, e = 5) => {
    let points = [];
    let lat = 0,
      lng = 0;
    for (let index = 0; index < t.length;) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += dlng;

      points.push({
        latitude: lat / Math.pow(10, e),
        longitude: lng / Math.pow(10, e),
      });
    }
    return points;
  };

  useEffect(() => {
    fetchRoute();
  }, [destination]);

  // Interpolate the animation value to determine the segment of the route to draw
  const interpolatedRoute: any = animationRoute.interpolate({
    inputRange: [0, 1],
    outputRange: [0, routeCoordinates.length],
  });

  // const animatedCoordinates = routeCoordinates.slice(0, Math.ceil(interpolatedRoute.__getValue()));
  const [animatedCoordinates, setAnimatedCoordinates] = useState<any>();
   const animateRoute = () => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(animationRoute, {
              toValue: 1,
              duration: 3000,
              easing: Easing.linear,
              useNativeDriver: false,
            }),
            Animated.timing(animationRoute, {
              toValue: 0,
              duration: 2000,
              easing: Easing.linear,
              useNativeDriver: false,
            }),
          ]),
        ).start();
      };
  useEffect(() => {
    if (routeCoordinates.length > 0 && destination) {
   

      runOnJS(animateRoute()); // Start the animation after route is fetche
    }
  }, [routeCoordinates, pickUpLocation, destination]);

  const [time, setTime] = useState(0);

  useEffect(() => {
    if (inputFields.length === 0 && routeCoordinates && destination) {
      const timeout = setTimeout(() => {
        // Update animatedCoordinates
        const newCoordinates = routeCoordinates.slice(
          0,
          Math.ceil(interpolatedRoute.__getValue()),
        );
        if (
          JSON.stringify(animatedCoordinates) !== JSON.stringify(newCoordinates)
        ) {
          setAnimatedCoordinates(newCoordinates);
        }

        // Update time with a logic that loops between 0 and 500
        setTime(prevTime => (prevTime > 500 ? 0 : prevTime + 1));

        // Clear animation listeners if necessary
        return () => {
          animationRoute.removeAllListeners();
        };
      }, 100);

      // Clear timeout when the component unmounts or dependencies change
      return () => clearTimeout(timeout);
    }
  }, [time, inputFields, routeCoordinates, interpolatedRoute]);

  // const animatedCoordinates = routeCoordinates.slice(0, Math.ceil(interpolatedRoute));

  // Get animated coordinate by combining latitude and longitude

  const calculateRadiusFromDistance = (pickup: any, destination: any) => {
    if (destination) {
      const earthRadius = 6371; // Radius of the Earth in kilometers
      const dLat = (destination.latitude - pickup.latitude) * (Math.PI / 180);
      const dLon = (destination.longitude - pickup.longitude) * (Math.PI / 180);

      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(pickup.latitude * (Math.PI / 180)) *
        Math.cos(destination.latitude * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = earthRadius * c * 1000; // Distance in meters

      // Adjust radius based on the calculated distance (optional scaling factor)
      const scalingFactor = 0.03; // Adjust scaling factor as needed
      return distance * scalingFactor;
    } else {
      return 4;
    }
  };

  useEffect(() => {
    if (pickUpLocation && destination && mapRef.current) {
      const coordinates = [];
      if (!destination) {
        coordinates.push({
          latitude: pickUpLocation.latitude,
          longitude: pickUpLocation.longitude,
        });
      } else {
        coordinates.push(
          {
            latitude: pickUpLocation.latitude,
            longitude: pickUpLocation.longitude,
          },
          { latitude: destination?.latitude, longitude: destination?.longitude },
        );
      }
      // const coordinates = [
      //   {
      //     latitude: pickUpLocation.latitude,
      //     longitude: pickUpLocation.longitude,
      //   },
      //   {latitude: destination?.latitude, longitude: destination?.longitude},
      // ];

      // Fit the map to include both the pickup and destination points
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 120, right: 200, bottom: 190, left: 200 }, // Padding around the edges
        animated: true, // Animate the zoom change
      });

      const newRadius = calculateRadiusFromDistance(
        pickUpLocation,
        destination,
      );
      setRadius(newRadius);
    } else {
      if (pickUpLocation && !destination) {
        mapRef.current.animateCamera(
          {
            center: {
              latitude: pickUpLocation.latitude,
              longitude: pickUpLocation.longitude,
            },
            zoom: 18,
          },
          {
            duration: 500,
          },
        );
      }
    }
  }, [
    pickUpLocation,
    destination,
    radius,
    routeCoordinates,
    initialRegion,
    locatePosition,
  ]);

  // const [carData, setCarData] = useState<Car[]>([]);
  useEffect(() => {
    const fetchCarData = async () => {
      const CarDataFromFCM = lastMessage || [];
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
  }, [lastMessage]);

  const Divider = () => {
    return (
      <View
        style={[
          styless.dashedDivider,
          { borderBottomColor: isDark ? color.whiteColor : color.blackColor },
        ]}
      />
    );
  };

  const styless = StyleSheet.create({
    dashedDivider: {
      borderBottomWidth: 1, // Thickness of the divider
      borderBottomColor: '#000', // Color of the divider
      borderStyle: 'dashed', // Make it dashed
      marginVertical: 17, // Spacing around the divider
      marginHorizontal: 20,
      width: '70%',
      right: 5,
    },
  });
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}>
      <View
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: isDark ? color.darkPrimary : color.whiteColor,
        }}>
        <ScrollView style={{ position: 'relative' }}>
          <TouchableOpacity
            onPress={() => {
              setLocatePosition(!locatePosition);
            }}
            style={{ position: 'absolute', zIndex: 200, top: 30, right: 10 }}>
            <Image
              source={Images.dropOffLocationIcon}
              style={{
                height: windowHeight(40),
                width: windowWidth(50),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>

          <MapView
            ref={mapRef}
            mapType="standard"
            initialRegion={initialRegion}
            rotateEnabled={false}
            style={{ width: '100%', height: windowHeight(1000) }}
            zoomEnabled={true}
            scrollEnabled={true}
            pitchEnabled={true}
            showsBuildings={false}
            customMapStyle={mapCustomStyle}>
            {pickUpLocation && (
              <AnimatedCircle
                center={pickUpLocation || location}
                radius={interpolatedRadius}
                fillColor={'rgba(221, 23, 72, 0)'}
                strokeColor={'rgba(221, 23, 72, 0.5)'}
              />
            )}

            {animatedCoordinates && (
              <AnimatedPolyLine
                coordinates={animatedCoordinates}
                strokeColor={color.lightRed}
                strokeWidth={3}
              />
            )}
            {destination && (
              <Marker
                coordinate={{
                  latitude: destination.latitude,
                  longitude: destination.longitude,
                }}>
                <Image
                  source={Images.greencar}
                  style={{
                    height: windowHeight(50),
                    width: windowWidth(50),
                    resizeMode: 'contain',
                  }}
                />
              </Marker>
            )}

            {pickUpLocation && (
              <Circle
                center={pickUpLocation}
                radius={destination ? radius : 4} // Adjust for inner circle radius
                fillColor={color.lightRed}
                strokeColor={color.lightRed}
              />
            )}

            {/* <Marker coordinate={{latitude:9.03,longitude:38.74}}  title='Pick Up'>
                        <View style={{alignItems:'center'}}>
                        <Text style={{ backgroundColor: color.darkBlue,padding: 5,borderRadius: 5, fontSize: 12, fontWeight: 'bold', color: '#fff', textAlign: 'center',}}>Pick Up</Text>
                        <View style={{
                            width: 0,
                            height: 0,
                            borderLeftWidth: 5,
                            borderRightWidth: 5,
                            borderTopWidth: 10,
                            borderLeftColor: 'transparent',
                            borderRightColor: 'transparent',
                            borderTopColor: color.darkBlue,
                            marginTop: -1,
                        }} />
                        </View>
          </Marker> */}

            {carData.map(car => (
              <Marker
                key={car.driverId}
                // tracksViewChanges={imageLoaded ? false : true}
                anchor={{ x: 0.5, y: 0.5 }}
                coordinate={{
                  latitude: car.latitude,
                  longitude: car.longitude,
                }}>
                {/* Custom marker image */}
                <View style={[{ width: windowWidth(50) }]}>
                  <Image
                    source={Images.homeMapCar}
                    style={[
                      {
                        width: 40,
                        height: 40,
                        resizeMode: 'contain',
                        transform: [{ rotate: `${car.rotationDegree}deg` }],
                      },
                    ]}
                  />
                </View>
              </Marker>
            ))}
          </MapView>
        </ScrollView>

        <View
          style={[
            styles.mainContainer,
            { backgroundColor: isDark ? color.bgDark : color.whiteColor },
          ]}>
          <Shadow
            distance={40}
            startColor={isDark ? color.bgDark : color.whiteColor}
            offset={[0, 10]}
            sides={{ top: true }}
            corners={{ topStart: true, topEnd: true }}>
            <View
              style={[
                styles.innerContainer,
                {
                  backgroundColor: isDark ? color.bgDark : color.whiteColor,
                },
              ]}>
              {/* <View style={[styles.backgroundImageStyle]}>
              <Image
                source={Images.backgroundSearch}
                style={{opacity: 0.2, width: '100%', height: '100%'}}
              />
            </View> */}

              <Text
                style={{
                  ...styles.textStyle,
                  color: isDark ? color.whiteColor : color.blackColor,
                  fontSize: fontSizes.FONT28,
                  marginTop:
                    inputFields.length == 0
                      ? windowHeight(23)
                      : windowHeight(5),
                }}>
                {t('findingDriver.searchingDriver')}
              </Text>
              {/*             
            {inputFields.length==0 && <View style={[styles.spinnerStyle]}>
              <CircleSnail color={color.lightRed} size={windowHeight(158)} thickness={5}/>
            </View>} */}

              {inputFields.length == 0 && (
                <View style={styles.container}>
                  <Animated.View
                    style={[
                      styles.lineContainer,
                      { transform: [{ translateX: translateXInterpolation }] },
                    ]}>
                    <View style={[styles.loadingLine, { width: 40 }]} />
                    <View style={styles.gap} />
                    <View style={[styles.loadingLine, { width: 60 }]} />
                    <View style={styles.gap} />
                    <View style={[styles.loadingLine, { width: 80 }]} />
                    <View style={styles.gap} />
                    <View style={[styles.loadingLine, { width: 100 }]} />
                  </Animated.View>
                </View>
              )}

              <View
                style={[
                  styles.searchContainer,
                  {
                    marginTop: windowHeight(-60),
                  },
                ]}>
                {/* piclup and Dropoff */}
                <View style={[styles.outerLocationContainer]}>
                  <View
                    style={[
                      { flexDirection: 'column', alignItems: 'center' },
                      { marginTop: 25 },
                    ]}>
                    <Image
                      source={Images.mapMarker}
                      style={{
                        height: windowHeight(32),
                        width: windowWidth(32),
                        resizeMode: 'contain',
                        top: 5,
                      }}
                    />
                    <View
                      style={{
                        borderStyle: 'dotted',
                        height:
                          inputFields.length > 0
                            ? inputFields.length == 1
                              ? 140
                              : 160
                            : 30,
                        borderLeftWidth: 1,
                        marginHorizontal: windowHeight(10),
                        borderLeftColor: color.lightRed,
                      }}
                    />
                    <Image
                      source={Images.gpsIcon}
                      style={{ height: windowHeight(24), width: windowWidth(23) }}
                    />
                  </View>
                  <View style={[styles.mainLocationContainer]}>
                    <Text
                      style={[
                        styles.locationTextStyle,
                        {
                          color: isDark ? color.whiteColor : color.blackColor,
                        },
                      ]}>
                      {pickUpLocationName}
                    </Text>

                    <Divider />
                    <Text
                      style={[
                        styles.locationTextStyle,
                        {
                          top: -10,
                          color: isDark ? color.whiteColor : color.blackColor,
                        },
                      ]}>
                      {dropOffLocationName}
                    </Text>

                    {inputFields.map((_, mapIndex) => (
                      <View
                        key={mapIndex}
                        style={{
                          flexDirection: 'row',
                          gap: 10,
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            maxWidth: windowWidth(311),
                          }}>
                          <View style={{ width: '100%' }}>
                            <View style={{ position: 'relative' }}>
                              <TextInput
                                key={mapIndex}
                                style={{
                                  zIndex: 0,
                                  color: color.blackColor,
                                  borderWidth: windowHeight(1),
                                  borderColor: color.blackColor,
                                  width: '100%',
                                  backgroundColor: color.whiteColor,
                                  borderRadius: windowHeight(8),
                                  paddingLeft: windowWidth(10),
                                  paddingRight: windowWidth(45),
                                }}
                                placeholder="Add Location"
                                placeholderTextColor={color.lightRed}
                                value={selectedLocations[mapIndex]}
                                onFocus={() => setFocusedInputIndex(mapIndex)}
                                // onBlur={() => setFocusedInputIndex(null)}
                                onChangeText={input => {
                                  handleOnChangeText(input, mapIndex);
                                }}
                              />

                              {focusedInputIndex === mapIndex &&
                                dropdownVisible &&
                                suggestions.length >= 3 && (
                                  <View
                                    style={{
                                      zIndex: 100,
                                      width: '100%',
                                      backgroundColor: 'blue',
                                    }}>
                                    <FlatList
                                      style={{ position: 'absolute' }}
                                      data={suggestions}
                                      keyExtractor={item => item?.place_id}
                                      renderItem={({ item }) => (
                                        <TouchableOpacity
                                          style={{
                                            flexDirection: 'row',
                                            justifyContent: 'flex-start',
                                            alignItems: 'center',
                                            gap: windowWidth(10),
                                            backgroundColor: 'white',
                                            width: '100%',
                                            paddingHorizontal: 2,
                                            borderBottomColor: color.blackColor,
                                            borderWidth: 1,
                                          }}
                                          onPress={() => {
                                            handlePlaceSelectDropDown(
                                              item,
                                              mapIndex,
                                            );
                                          }}>
                                          <View>
                                            <PickLocation
                                              colors={color.lightRed}
                                            />
                                          </View>
                                          <Text
                                            style={{
                                              color: color.blackColor,
                                              fontSize: fontSizes.FONT20,
                                            }}>
                                            {item.description}
                                          </Text>
                                        </TouchableOpacity>
                                      )}
                                      CellRendererComponent={({ children }) => (
                                        <View style={{ zIndex: 100 }}>
                                          {children}
                                        </View>
                                      )}
                                    />
                                  </View>
                                )}
                            </View>

                            <TouchableOpacity
                              style={[styles.mapPickerContainer]}
                              onPress={() => openMapForSelection(mapIndex)}>
                              <Image
                                source={Images.mapPicker}
                                style={{ width: 40, height: 40 }}
                              />
                            </TouchableOpacity>
                          </View>
                        </View>

                        <TouchableOpacity
                          onPress={() => removeInputField(mapIndex)}
                          style={{ width: windowWidth(20) }}>
                          <Text
                            style={{
                              color: color.lightRed,
                              fontSize: fontSizes.FONT30,
                            }}>
                            -
                          </Text>
                        </TouchableOpacity>
                      </View>
                    ))}

                    {/* {inputFields.length < 2 && (
                    <TouchableOpacity
                      style={[styles.addStopContainer]}
                      onPress={addInputField}>
                      <Text
                        style={{
                          color: color.whiteColor,
                          fontSize: fontSizes.FONT30,
                        }}>
                        +
                      </Text>
                    </TouchableOpacity>
                  )} */}
                  </View>
                </View>
                {inputFields.length > 0 && (
                  <View style={{ marginTop: 10 }}>
                    <Button
                      title="Done"
                      backgroundColor={color.lightRed}
                      textColor={color.whiteColor}
                      height={45}
                      width={150}
                      onPress={handleAddStopSubmission}
                    />
                  </View>
                )}

                {/* buttons */}
                <View
                  style={[
                    styles.innerContainerHeader,
                    {
                      marginTop:
                        inputFields.length == 0
                          ? windowHeight(50)
                          : windowHeight(10),
                    },
                  ]}>
                  <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                      onPress={() => setShowCancelModal(true)}
                      style={[
                        styles.saveLocationContainer,
                        {
                          backgroundColor: isDark
                            ? color.darkGrey1
                            : color.whiteColor,
                        },
                      ]}>
                      <Text style={[styles.textStyle, { color: color.realRed }]}>
                        {t('myRide.cancel')}
                      </Text>
                    </TouchableOpacity>
                    
                  </View>
                </View>
              </View>
            </View>
          </Shadow>
        </View>
      </View>

      <Modal visible={showMap} animationType="slide">
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            {/* MapView */}
            <MapView
              style={{ flex: 1 }}
              // initialRegion={initialRegion}
              initialRegion={{
                latitude: 9.03,
                longitude: 38.74,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
              onRegionChangeComplete={region => setSelectedPosition(region)}
              rotateEnabled={false}
              customMapStyle={mapCustomStyle}
            />

            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                marginLeft: -20,
                marginTop: -40,
              }}>
              <Image
                source={Images.picker}
                style={{ width: 50, height: 50 }}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Bottom Confirm/Close buttons */}
          <View
            style={[
              external.fd_row,
              external.js_space,
              external.ai_center,
              {
                height: windowHeight(70),
                borderWidth: 1,
                borderRadius: 3,
                borderBottomColor: color.whiteColor,
                borderRightColor: color.whiteColor,
                borderLeftColor: color.whiteColor,
                marginHorizontal: windowWidth(5),
                paddingHorizontal: windowWidth(10),
              },
            ]}>
            <Button
              width={windowWidth(160)}
              height={windowHeight(50)}
              backgroundColor={color.red}
              textColor={color.whiteColor}
              title="Confirm"
              onPress={handleMapSelect}
            />
            <Button
              backgroundColor={color.red}
              textColor={color.whiteColor}
              width={windowWidth(160)}
              height={windowHeight(50)}
              title="Close"
              onPress={() => {
                setShowMap(false);
                setSelectedPosition(null);
              }}
            />
          </View>
        </View>
      </Modal>

      <AlertModal
        showModal={showCancelAlertModal}
        onPressCancel={() => {
          setShowCancelAlertModal(false);
        }}
        alertMessage="Are you sure you want to cancel your order?"
        confirmationButtonText="Yes"
        cancelButtonText={'No'}
        onPressOk={() => {
          handleCancelConfirmation();
        }}
      />

      <AlertModal
        showModal={showSaveLocationAlertModal}
        alertMessage="The location is saved!"
        onPressOk={() => {
          setShowSaveLocationAlertModal(false);
        }}
      />
      <AlertModal
        showModal={addLocationModal}
        alertMessage="Stop Locations Added!"
        onPressOk={() => {
          setAddLocationModal(false);
        }}
        header="Confirmation"
      />
      <AlertModal
        showModal={alreadyExistAlert}
        alertMessage="This location is already saved."
        onPressOk={() => {
          setAlreadyExistAlert(false);
        }}
        header="Information"
      />

      <CancelModal
        showModal={showCancelModal}
        onPressReason={handleCancelOrder}
        onPressCancel={() => {
          setShowCancelModal(false);
        }}
      />
      <LoadingModal
        showModal={showLoading}
        loadingMessage="Canceling Request...."
      />
      <SaveLocationModal
        showModal={showSaveLocationModal}
        onPress={() => {
          setShowSaveLocationModal(false);
        }}
        onChangeTextName={onChangeTextName}
        nameValue={savedLocationName}
        locationValue={dropOffLocationName}
        locationEditEnable={false}
        onPressSave={handleSaveLocation}
        showAlert={showSaveLocationModalAlert}
        hideAlert={() => {
          setshowSaveLocationModalAlert(false);
        }}
      />
      <AlertModal
        showModal={noCarsAvaliableModal}
        alertMessage="There is no car around, please try again."
        header="Information"
        onPressOk={() => {
          setNoCarsAvaliablemodal(false);
          setLastMessage(null);
          navigate('Drawer');
        }}
      />

      <AlertModal
        showModal={carBusy}
        alertMessage="All cars are busy at the moment."
        onPressOk={() => {
          setCarsBusy(false);
          navigate('Drawer');
        }}
      />
    </KeyboardAvoidingView>
  );
};

export default FindingDriver;
