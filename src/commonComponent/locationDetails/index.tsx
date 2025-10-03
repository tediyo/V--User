import {Text, View, Image, KeyboardAvoidingView} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import {styles} from './styles';
import {useValues} from '../../../App';
import {LocationDetailsProps} from './type';
import AlertModal from '../../components/alertModal';
import color from '../../themes/appColors';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import Images from '../../utils/images';
import {useGoogleApiKey} from '../../utils/GoogleApiKeyContext';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';

const LocationDetails: React.FC<LocationDetailsProps> = ({
  pickUpLocationName,
  dropOffLocationName,
}) => {
  const [locationData, setLocationData] = useState<any>();
  const [initialRegion, setInitialRegion] = useState<any>();
  const [addLocationModal, setAddLocationModal] = useState(false);
  const [markers, setMarkers] = useState<any>();
  const {viewRTLStyle, textRTLStyle, isDark} = useValues();
  const [pickUpLocation, setPickUpLocation] = useState<any>();
  const [dropOffLocation, setDropOffLocation] = useState<any>();
  const mapRef = useRef<any>(null);
  const {googleApiKey} = useGoogleApiKey();

  useEffect(() => {
    const pickUpMarker = [
      {
        latitude: locationData?.pickUpLocation.latitude,
        longitude: locationData?.pickUpLocation.longitude,
      },
    ];
    setMarkers(pickUpMarker);

    const fetchLocations = async () => {
      const pickUpLocation = await reverseGeocode(
        locationData?.pickUpLocation.latitude,
        locationData?.pickUpLocation.longitude,
      );
      const dropOffLocation = await reverseGeocode(
        locationData?.dropOffLocation.latitude,
        locationData?.dropOffLocation.longitude,
      );
      setPickUpLocation(pickUpLocation);
      setDropOffLocation(dropOffLocation);
    };

    fetchLocations();
    setInitialRegion(calculateInitialRegion());
  }, [pickUpLocation, dropOffLocation]);

  const reverseGeocode = async (latitude: number, longitude: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results?.length > 0) {
      return data.results[0].formatted_address;
    }

    return `Lat: ${latitude}, Lon: ${longitude}`;
  };

  const markerss = [
    {latitude: 9.030083, longitude: 38.752196},
    {latitude: 9.031796, longitude: 38.740758},
    {latitude: 9.037945, longitude: 38.748349},
    {latitude: 9.03987, longitude: 38.75163},
  ];

  useEffect(() => {
    if (mapRef.current && markerss?.length > 0) {
      mapRef.current.fitToCoordinates(markers, {
        edgePadding: {top: 50, right: 50, bottom: 50, left: 50},
        animated: true,
      });
    }
  }, [markerss]);

  const calculateInitialRegion = () => {
    let minLat = markerss[0].latitude,
      maxLat = markerss[0].latitude;
    let minLng = markerss[0].longitude,
      maxLng = markerss[0].longitude;

    markerss.forEach(marker => {
      minLat = Math.min(minLat, marker.latitude);
      maxLat = Math.max(maxLat, marker.latitude);
      minLng = Math.min(minLng, marker.longitude);
      maxLng = Math.max(maxLng, marker.longitude);
    });

    const latitudeDelta = maxLat - minLat;
    const longitudeDelta = maxLng - minLng;

    return {
      latitude: (minLat + maxLat) / 2,
      longitude: (minLng + maxLng) / 2,
      latitudeDelta: latitudeDelta + 0.01,
      longitudeDelta: longitudeDelta + 0.01,
    };
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text?.length > maxLength) {
      return text.substring(0, maxLength);
    }
    return text;
  };

  return (
    <KeyboardAvoidingView style={{flex: 1}}>
      <View style={[styles.addressContainer, {flexDirection: viewRTLStyle}]}>
        <View style={[styles.outerLocationContainer]}>
          <View style={[styles.mainLocationContainer]}>
            <View
              style={[
                styles.searchContainer,
                {
                  marginTop: windowHeight(0),
                },
              ]}></View>
            <View style={[styles.outerLocationContainer]}>
              <View
                style={[
                  {flexDirection: 'column', alignItems: 'center'},
                  {marginTop: 5},
                ]}>
                {/* <Image
                  source={Images.mapMarker}
                  style={{
                    height: windowHeight(30),
                    width: windowWidth(30),
                    resizeMode: 'contain',
                  }}
                /> */}
                <FontAwesome6Icon
                  name="location-dot"
                  size={20}
                  color={color.red}
                />

                <View
                  style={{
                    borderStyle: 'dotted',
                    height: 25,
                    borderLeftWidth: 1,
                    marginHorizontal: windowHeight(10),
                    borderLeftColor: color.lightRed,
                  }}
                />
                {/* <Image
                  source={Images.gpsIcon}
                  style={{height: windowHeight(30), width: windowWidth(23)}}
                /> */}
                <FontAwesome6Icon
                  name="location-crosshairs"
                  size={18}
                  color={color.realRed}
                />
              </View>
              <View
                style={[
                  styles.mainLocationContainer,
                  {backgroundColor: isDark ? color.bgDark : color.whiteColor},
                ]}>
                <View
                  style={[
                    styles.locationContainer,
                    {backgroundColor: isDark ? color.bgDark : color.whiteColor},
                  ]}>
                  <Text
                    style={[
                      styles.locationTextStyle,
                      {
                        backgroundColor: isDark
                          ? color.bgDark
                          : color.whiteColor,
                        color: isDark ? color.whiteColor : color.blackColor,
                      },
                    ]}>
                    {truncateText(pickUpLocationName, 32)}
                  </Text>
                </View>

                <View
                  style={{
                    borderStyle: 'dotted',
                    width: 260,

                    borderTopWidth: 1.9,
                    left: windowWidth(-25),
                    marginHorizontal: windowHeight(10),
                    borderTopColor: isDark ? color.whiteColor : color.lightRed,
                  }}
                />
                {/* Drop-Off Location */}
                <View
                  style={[
                    styles.locationContainerDrop,
                    {backgroundColor: isDark ? color.bgDark : color.whiteColor},
                  ]}>
                  <Text
                    style={[
                      styles.locationTextStyle,
                      {
                        backgroundColor: isDark
                          ? color.bgDark
                          : color.whiteColor,
                        color: isDark ? color.whiteColor : color.blackColor,
                      },
                    ]}>
                    {truncateText(dropOffLocationName, 32)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LocationDetails;
