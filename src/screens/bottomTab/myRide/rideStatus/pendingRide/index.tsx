import {View, FlatList, Dimensions} from 'react-native';
import React, {useState, useEffect} from 'react';
import RideContainer from '../../rideContainer';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../navigation/types';
import {useNavigation} from '@react-navigation/native';
import App, {useValues} from '../../../../../../App';
import RideContainerCard from '../../rideContainerCard';

import axios from 'axios';
import {getData} from '../../../../../utils/asyncStorage';
import {AppConstants} from '../../../../../utils/appConstants';
import LoadingModal from '../../../../../components/loadingModal';
import api from '../../../../../api/axiosAPI';

type PendingProp = NativeStackNavigationProp<RootStackParamList>;

const PendingRide: React.FC = () => {
  const {navigate} = useNavigation<PendingProp>();
  const {t} = useValues();

  const [pendingRides, setPendingRides] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = await getData('authToken');
        const user: any = await getData('user');
        const userInfo = JSON.parse(user);

        const response = await api.get(
          `${AppConstants.TripsUrl}/trip_accepted/${userInfo.id}?pageNumber=0&pageSize=10`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const pendingRidedata = response;
        const formatedPendingData = pendingRidedata?.map(
          (data: any, index: number) => {
            const rideDetail = {
              status: 'PENDING',
              index: index,
              tripId: data?.id,
              driverInfo: {
                driverName: data?.driverName,
                driverRating: '4.3',
                driverPhoto: data?.photo,
                totalRatings: data?.totalNumber,
                driverId: data?.driverId,
              },
              vehicleInfo: {
                plateNumber: 'B23568',
                model: 'Suzuki Dzire',
                carColor: 'Blue',
              },
              tripInfo: {
                status: 'Pending',
                pickUpLocation: {
                  latitude: JSON.parse(data?.pickupLocation).latitude,
                  longitude: JSON.parse(data?.pickupLocation).longitude,
                },
                dropOffLocation: {
                  latitude: JSON.parse(data?.dropoffLocation).latitude,
                  longitude: JSON.parse(data?.dropoffLocation).longitude,
                },
                pickUpLocationName: JSON.parse(data?.pickupLocation)
                  .description,
                dropOffLocationName: JSON.parse(data?.dropoffLocation)
                  .description,
                pickUpTime: data?.startTime,
              },
              billInfo: {
                rideFare: data?.estimatedPrice,
                couponSaving: '0',
                totalAccessFee: '0',
              },
            };

            return rideDetail;
          },
        );

        setPendingRides(formatedPendingData);
      } catch (error) {
        setLoading(false);
        console.error('Error fetching pending rides: ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const CustomCell = ({index, children}: any) => {
    return (
      <View style={{zIndex: -index, position: 'relative'}}>{children}</View>
    );
  };

  const renderItem = ({item}: any) => {
    return (
      <RideContainerCard
        rideDetail={item}
        onPress={() => navigate('PendingRideScreen', {rideDetail: item})}
      />
    );
  };

  const onPressCard = async (item: any) => {
    try {
      const response = await api.get(
        `/api/v1/user/driverDriverProfile/${item.driverInfo.driverId}`,
      );
      if (response) {
        const data: any = response;
        const newItem: any = {
          ...item,
          vehicleInfo: {
            ...item.vehicleInfo,
            plateNumber: data?.vehicle?.vehiclePlateNumber,
            model:
              String(data?.vehicle?.vehicleBrand?.name) +
              ' ' +
              String(data?.vehicle?.vehicleModel?.name),
          },
          driverInfo: {
            ...item.driverInfo,
            phoneNumber: data?.phoneNumber,
            driverPhoto: data?.photo,
          },
        };

        navigate('PendingRideScreen', {rideDetail: newItem});
      }
    } catch (error) {
      console.error('Error fetching driver info: ', error);
    }
  };

  return (
    <>
      <FlatList
        data={pendingRides}
        keyExtractor={(item: any) => item.index.toString()}
        style={{position: 'relative'}}
        renderItem={({item, index}) => (
          <RideContainerCard
            rideDetail={item}
            index={index}
            onPress={async () => {
              await onPressCard(item);
            }}
          />
        )}
        CellRendererComponent={({index, children}: any) => (
          <CustomCell index={index}>{children}</CustomCell>
        )}
      />
      <LoadingModal showModal={loading} loadingMessage="Loading..." />
    </>
  );
};

export default PendingRide;
