import {View, FlatList, Text, TouchableOpacity, Image} from 'react-native';
import React, {useState, useEffect} from 'react';
import RideContainer from '../../rideContainer';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../navigation/types';
import color from '../../../../../themes/appColors';
import {useValues} from '../../../../../../App';
import {CanceledRideData} from '../../../../../data/canceledRideData';
import {external} from '../../../../../styles/externalStyle';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {styles} from './style.tsx';
import style from '../../../../auth/otpVerification/style.tsx';
import LineContainer from '../../../../../commonComponent/lineContainer/index.tsx';
import LocationDetails from '../../../../../commonComponent/locationDetails/index.tsx';
import RideContainerCard from '../../rideContainerCard/index.tsx';
import {windowHeight, windowWidth} from '../../../../../themes/appConstant.tsx';
import Images from '../../../../../utils/images/index.tsx';
import darkMapStyle from '../../../../darkMapStyle/index.tsx';
import lightMapStyle from '../../../../darkMapStyle/ligthMapStyle/index.tsx';
import { getData } from '../../../../../utils/asyncStorage.ts';
import axios from 'axios';
import { AppConstants } from '../../../../../utils/appConstants/index.ts';


type CancelRideProps = NativeStackNavigationProp<RootStackParamList>;

const CancelRide: React.FC = () => {
  const {t, isDark} = useValues();
  const {navigate} = useNavigation<CancelRideProps>();

  const [canceledRides, setCanceledRides] = useState<any>();
  const customMapStyle = isDark ? darkMapStyle : lightMapStyle;

  useEffect(() => {
    // Fetch completed rides from the database
    const indexedData = CanceledRideData.map((data, index) => {
      return {...data, index: index};
    });

    setCanceledRides(indexedData);
  }, []);


  const onPressCard = async(item:any)=>{
    try {
      const response = await axios.get(`/user/driverDriverProfile/${item.driverInfo.driverId}`);
      if(response){
        const data:any = response
        const newItem:any = {
          ...item,
          vehicleInfo: {
            ...item.vehicleInfo,
            plateNumber: data?.vehicle?.vehiclePlateNumber,
            model:String(data?.vehicle?.vehicleBrand?.name)+" " + String(data?.vehicle?.vehicleModel?.name),
          },
          driverInfo:{
            ...item.driverInfo,
            phoneNumber:data?.phoneNumber,
            driverPhoto:data?.photo,
          }
        };

        navigate('CancelRideScreen', {rideDetail: newItem})
      
      }
      
    } catch (error) {
      console.error("Error fetching driver info: ",error)
    }

  }


  const renderItem = ({item, index}: any) => {
    if (item.driverInfo) {
      return (
        <RideContainerCard
          rideDetail={item}
          index={index}
          onPress={async() => {await onPressCard(item)}}
        />
      );
    } else {
      return (
        <TouchableOpacity
          style={{
            position: 'relative',
            shadowColor: color.whiteColor,
            marginTop: index == 0 ? windowHeight(15) : windowHeight(-30),
            elevation: 8,
          }}
          onPress={() => {
            navigate('CancelRideNoDriverScreen', {rideDetail: item});
          }}
          activeOpacity={0.9}>
          <View
            style={[
              styles.innerContainer,
              {
                backgroundColor: color.whiteColor,
                borderWidth: windowHeight(1),
                borderColor: color.blackColor,
                borderRadius: windowHeight(35),
                paddingTop: index == 0 ? windowHeight(0) : windowHeight(15),
              },
            ]}>
            <View>
              {/* Cancel text goes here */}
              <View
                style={{
                  flexDirection: 'row-reverse',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginVertical: windowHeight(15),
                  paddingHorizontal: windowWidth(10),
                  width: '100%',
                }}>
                <Text style={[styles.ratingText]}>{t('myRide.cancel')}</Text>
                <Text style={{paddingHorizontal: 10, color: color.lightRed}}>
                  {item?.tripInfo.pickUpTime}
                </Text>
              </View>
              <View style={[styles.mapOuterContainer]}>
                <MapView
                  mapType="standard"
                  provider={PROVIDER_GOOGLE}
                  customMapStyle={customMapStyle}
                  style={styles.mapContainer}
                  initialRegion={{
                    latitude: 8.9778,
                    longitude: 38.7993,
                    latitudeDelta: 1.1,
                    longitudeDelta: 1.2,
                  }}
                  scrollEnabled={false}
                  zoomEnabled={false}
                  rotateEnabled={false}
                  pitchEnabled={false}>
                  <Marker
                    title={'Start'}
                    coordinate={{
                      latitude: item?.tripInfo.pickUpLocation.latitude,
                      longitude: item?.tripInfo.pickUpLocation.longitude,
                    }}
                  />
                  <Marker
                    title={'End'}
                    coordinate={{
                      latitude: item?.tripInfo.dropOffLocation.latitude,
                      longitude: item?.tripInfo.dropOffLocation.longitude,
                    }}
                  />
                </MapView>
              </View>
            </View>
            <View style={[styles.dashContainer]}>
              <View style={[styles.dashedLine]} />
            </View>

            <View style={[styles.mainLocationContainer]}>
              <View style={[styles.iconContainer]}>
                <Image
                  source={Images.pickUpLocationIcon}
                  style={[styles.iconStylePickUp]}
                />
                <View style={[styles.iconDashedLine]} />
                <Image
                  source={Images.dropOffLocationIcon}
                  style={[styles.iconStyleDropOff]}
                />
              </View>
              <View style={[styles.locationContainer]}>
                <Text style={[styles.locationText]}>
                  {item?.tripInfo.pickUpLocationName}
                </Text>
                <Text style={[styles.locationText]}>
                  {item?.tripInfo.dropOffLocationName}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      );
    }
  };

  const CustomCell = ({index, children}: any) => {
    return (
      <View style={{zIndex: -index, position: 'relative'}}>{children}</View>
    );
  };

  return (
    // <FlatList
    //   data={canceledRides}
    //   renderItem={renderItem}

    // />

    <FlatList
      data={[] || canceledRides}
      keyExtractor={(item: any) => item.index.toString()}
      style={{position: 'relative'}}
      renderItem={renderItem}
      CellRendererComponent={({index, children}: any) => (
        <CustomCell index={index}>{children}</CustomCell>
      )}
    />
  );
};

export default CancelRide;
