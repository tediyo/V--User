import {FlatList, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import RideContainer from '../../rideContainer';
import {RootStackParamList} from '../../../../../navigation/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import color from '../../../../../themes/appColors';
import {useValues} from '../../../../../../App';
import {CompletedRideData} from '../../../../../data/completedRideData';
import RideContainerCard from '../../rideContainerCard';
import {getData} from '../../../../../utils/asyncStorage';
import Images from '../../../../../utils/images';
import {AppConstants} from '../../../../../utils/appConstants';
import LoadingModal from '../../../../../components/loadingModal';
import api from '../../../../../api/axiosAPI';

type CompletedRideProps = NativeStackNavigationProp<RootStackParamList>;

const CompletedRide: React.FC = () => {
  const {navigate} = useNavigation<CompletedRideProps>();
  const {t, isDark} = useValues();

  const [completedRides, setCompletedRides] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = await getData('authToken');
        const user: any = await getData('user');
        const userInfo = JSON.parse(user);

        // Fetch completed trips
        const response = await api.get(
          `/trip/passengerAllTrip/completed/${userInfo.id}?pageNumber=0&pageSize=10`,
        );
        console.log(response)

        const completedRideData: any = response;

        const formatedCompletedRideData = await Promise.all(
          completedRideData?.map(async (data: any, index: number) => {
            try {
              const driverId = data?.driverId;

              // Fetch driver rating
              const driverRatingResponse = await api.get(
                `/api/v1/userRatings/rate/driver/${driverId}`,
              );

              const driverRatings = driverRatingResponse;
              console.log(driverRatings, driverId);

              return {
                status: 'COMPLETED',
                index: index,
                tripId: data?.id,
                driverInfo: {
                  driverName: data?.driverName,
                  driverRating: driverRatings?.rate,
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
                  status: 'Completed',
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
                  tripCompletedTime: data?.endTime,
                },
                billInfo: {
                  rideFare: data?.fare,
                  couponSaving: '0',
                  totalAccessFee: '0',
                },
                paymentInfo: {
                  paymentId: '1001',
                  paymentMethod: 'Cash',
                  status: 'Paid',
                },
              };
            } catch (driverError) {
              console.error(
                `Error fetching rating for driver ${data?.driverId}: `,
                driverError,
              );

              return {
                status: 'COMPLETED',
                index: index,
                tripId: data?.id,
                driverInfo: {
                  driverName: data?.driverName,
                  driverRating: 0,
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
                  status: 'Completed',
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
                  tripCompletedTime: data?.endTime,
                },
                billInfo: {
                  rideFare: data?.fare,
                  couponSaving: '0',
                  totalAccessFee: '0',
                },
                paymentInfo: {
                  paymentId: '1001',
                  paymentMethod: 'Cash',
                  status: 'Paid',
                },
              };
            }
          }),
        );

        setCompletedRides(formatedCompletedRideData);
      } catch (error) {
        console.error('Error fetching completed rides data: ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [CompletedRide]);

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

        navigate('CompleteRideScreen', {rideDetail: newItem});
      }
    } catch (error) {
      console.error('Error fetching driver info: ', error);
    }
  };

  const renderItem = ({item}: any) => {
    return (
      <RideContainerCard
        rideDetail={item}
        onPress={() => navigate('CompleteRideScreen', {rideDetail: item})}
      />
    );
  };

  const CustomCell = ({index, children}: any) => {
    return (
      <View style={{zIndex: -index, position: 'relative'}}>{children}</View>
    );
  };

  return (
    // <FlatList
    //     data={completedRides}
    //     keyExtractor={(item) => item.index}
    //     renderItem={({ item, index }) => (
    //       // <RideContainerCard  rideDetail={item} index={index} onPress={() => navigate('CompleteRideScreen',{rideDetail:item})}/>
    //       <></>
    //     )}
    //   />
    <>
      <FlatList
        data={completedRides}
        keyExtractor={(item: any) => item.index.toString()}
        style={{
          position: 'relative',
          backgroundColor: isDark ? color.bgDark : color.whiteColor,
        }}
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

export default CompletedRide;
