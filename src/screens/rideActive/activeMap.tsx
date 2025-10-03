import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import darkMapStyle from '../darkMapStyle';
import lightMapStyle from '../darkMapStyle/ligthMapStyle';
import {useValues} from '../../../App';
import color from '../../themes/appColors';

import {useGoogleApiKey} from '../../utils/GoogleApiKeyContext';
import Images from '../../utils/images';
import CircleButton from '../../commonComponent/circleButton';

interface Location {
  latitude: number;
  longitude: number;
}

interface Route {
  origin: Location;
  destination: Location;
}

interface MapComponentProps {
  pickUpLocation: Location;
  dropOffLocation: Location;
  setDistanceTravelled: (distance: number) => void;
  setPrice: (price: number) => void;
  setTravelTime: (time: number) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({
  pickUpLocation,
  dropOffLocation,
  setDistanceTravelled,
  setPrice,
  setTravelTime,
}) => {
  const [route, setRoute] = useState<Route | null>(null);

  const googleApiKey: any = useGoogleApiKey();

  const staticPickUpLocation: Location = {
    latitude: 9.032806,
    longitude: 38.736826,
  };
  const staticDropOffLocation: Location = {
    latitude: 9.040938,
    longitude: 38.759335,
  };
  const mapRef = useRef<MapView>(null);
  useEffect(() => {
    if (pickUpLocation && dropOffLocation) {
      setRoute({
        origin: pickUpLocation,
        destination: dropOffLocation,
      });
    } else {
      setRoute({
        origin: staticPickUpLocation,
        destination: staticDropOffLocation,
      });
    }
    // }, [pickUpLocation, dropOffLocation]);
  }, []);

  useEffect(() => {
    if (pickUpLocation && dropOffLocation) {
      setRoute({
        origin: pickUpLocation,
        destination: dropOffLocation,
      });

      if (mapRef.current) {
        const latitudeDelta =
          Math.abs(pickUpLocation.latitude - dropOffLocation.latitude) + 0.05;
        const longitudeDelta =
          Math.abs(pickUpLocation.longitude - dropOffLocation.longitude) + 0.05;

        mapRef.current.animateToRegion(
          {
            latitude: (pickUpLocation.latitude + dropOffLocation.latitude) / 2,
            longitude:
              (pickUpLocation.longitude + dropOffLocation.longitude) / 2,
            latitudeDelta,
            longitudeDelta,
          },
          500,
        );
      }
    }
    // }, [pickUpLocation, dropOffLocation]);
  }, []);

  const {isDark} = useValues();
  const customMapStyle = isDark ? darkMapStyle : undefined;

  const handleReady = (result: {distance: number; duration: number}) => {
    const distance = result.distance;
    const duration = result.duration;

    setDistanceTravelled(distance);
    setTravelTime(duration);

    const pricePerKm = 50.0;
    const calculatedPrice = distance * pricePerKm;
    setPrice(calculatedPrice);
  };

  if (!route) {
    return null;
  }

  const CustomMarker: React.FC<{text: string}> = ({text}) => (
    <View style={styles.markerContainer}>
      <View style={styles.marker}>
        <Text style={styles.markerText}>{text}</Text>
      </View>
      <View style={styles.markerLeg} />
    </View>
  );

  return (
    <MapView
      style={styles.map}
      ref={mapRef}
      customMapStyle={customMapStyle}
      rotateEnabled={false}
      initialRegion={{
        latitude: (route.origin.latitude + route.destination.latitude) / 2,
        longitude: (route.origin.longitude + route.destination.longitude) / 2,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}>
      <Marker coordinate={route.origin}>
        <CustomMarker text="Pick Up" />
      </Marker>
      <Marker coordinate={route.destination}>
        <CustomMarker text="Drop Off" />
      </Marker>

      <MapViewDirections
        origin={route.origin}
        destination={route.destination}
        apikey={googleApiKey}
        strokeWidth={3}
        strokeColor={color.red}
        onReady={handleReady}
        optimizeWaypoints
        onError={errorMessage => {
          //console.log('Error on direction calculation:', errorMessage);
        }}
      />
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
  },
  marker: {
    backgroundColor: color.red,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  markerText: {
    color: 'white',
    fontWeight: 'bold',
  },
  markerLeg: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 15,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: color.red,
    alignSelf: 'center',
    marginTop: -2,
  },
});

export default MapComponent;
