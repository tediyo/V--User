import { Image, ImageBackground, Pressable, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { external } from '../../../styles/externalStyle';
import { commonStyles } from '../../../styles/commonStyle';
import HeaderTab from '../../../commonComponent/headerTab';
import CategoryDetail from './categoryDetail';
import { useValues } from '../../../../App';
import { styles } from './categoryDetail/style';
import { BackArrow, RightArrow } from '../../../utils/icons';
import color from '../../../themes/appColors';
import Images from '../../../utils/images';
import { windowHeight, windowWidth } from '../../../themes/appConstant';
import { auto } from '../../../constant';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import Geolocation from '@react-native-community/geolocation';
import { getCurrentPosition } from 'react-native-geolocation-service';
import { AppConstants } from '../../../utils/appConstants';
import api from '../../../api/api';
import { useGoogleApiKey } from '../../../utils/GoogleApiKeyContext';


type CategoryNavigationProp = NativeStackNavigationProp<RootStackParamList>;
const CategoryScreen: React.FC = () => {
  const { bgFullStyle, linearColorStyle, t } =
    useValues();
  const { navigate } = useNavigation<CategoryNavigationProp>()

  const [pickUpLocation, setPickUpLocation] = useState<any>()

  const { googleApiKey } = useGoogleApiKey()

  const getAddressFromCoordinates = async (
    latitude: number,
    longitude: number,
  ) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].formatted_address;
    }
    return `Lat: ${latitude}, Lon: ${longitude}`;
  };


  useEffect(() => {
    getCurrentLocation()
  }, [pickUpLocation])
  const getCurrentLocation = () => {

    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;
        const address = await getAddressFromCoordinates(latitude, longitude,);
        setPickUpLocation(address)

      }
    )
  }

  const handleOnRidePress = async () => {

    if (pickUpLocation) {
      navigate('LocationDrop', { pickupLocation: pickUpLocation })
    }
    else {
      navigate("LocationDrop")
    }
  }



  return (
    <SafeAreaView
      style={[external.pt_13, { backgroundColor: bgFullStyle }]}>
      <View style={[external.mb_40,]}>
        <HeaderTab tabName={'Services'} />
      </View>
      {/* <CategoryDetail /> */}

      <TouchableOpacity onPress={handleOnRidePress} activeOpacity={0.6} style={{ flexDirection: 'row', justifyContent: 'space-between', borderRadius: windowHeight(15), borderWidth: windowHeight(2), borderColor: color.lightRed, marginHorizontal: 'auto', width: '90%', height: windowHeight(70), backgroundColor: color.whiteColor, alignItems: 'center', paddingHorizontal: windowWidth(20) }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={Images.car1} style={{ width: windowWidth(100), height: windowHeight(50) }} />
          <Text style={{ color: color.lightRed, fontSize: windowHeight(24) }}>Ride</Text>
        </View>
        <View>
          <BackArrow colors={color.lightRed} />
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CategoryScreen;
