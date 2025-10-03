import {View, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import RideContainer from '../../rideContainer/index';
import color from '../../../../../themes/appColors';
import {useValues} from '../../../../../../App';
import {ActiveRideData} from '../../../../../data/activeRideData';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../navigation/types';
import {useNavigation} from '@react-navigation/native';
import RideContainerCard from '../../rideContainerCard';

import {getData} from '../../../../../utils/asyncStorage';
import Images from '../../../../../utils/images';
import {addEventListener} from '@react-native-community/netinfo';
import LoadingModal from '../../../../../components/loadingModal';
import api from '../../../../../api/axiosAPI';

type ActiveRideProps = NativeStackNavigationProp<RootStackParamList>;
const ActiveRide: React.FC = () => {
  const {t} = useValues();
  const {navigate} = useNavigation<ActiveRideProps>();
  const [activeRide, setActiveRide] = useState<any>();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = await getData('authToken');
        const user: any = await getData('user');
        const userInfo = JSON.parse(user);

        const response = await api.get(
          `/trip/passengerAllTrip/trip_began/${userInfo.id}?pageNumber=0&pageSize=10`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        // console.log("Active ride response: ",response)
        const activeRideData = response?.data;
        const formatedActiveRideData = activeRideData?.map(
          (data: any, index: number) => {
            const rideDetail = {
              status: 'ACTIVE',
              index: index,
              tripId: data?.id,
              driverInfo: {
                driverName: data?.driverName,
                driverRating: '4.4',
                driverPhoto: data?.photo,
                totalRatings: '3.5',
                driverId: data?.driverId,
              },
              vehicleInfo: {
                plateNumber: 'C23568',
                model: 'Suzuki Swift',
                carColor: 'Red',
              },
              tripInfo: {
                status: 'Active',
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
                tripCompletedTime: `${new Date().toTimeString()}`,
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

        setActiveRide(formatedActiveRideData);
      } catch (error) {
        setLoading(false);
        console.error('Error fetching active ride: ', error);
      } finally {
        setLoading(false); // End loading
      }
    };

    fetchData();
  }, []);

  // useEffect(()=>{

  //   // Fetch active ride from the database
  //   // There can only be one active ride at a time

  //   const indexedData = ActiveRideData.map((data,index)=>{
  //     return ({...data,index:index})
  //   })

  //   setActiveRide(indexedData)

  // },[])

  const renderItem = ({item}: any) => {
    return (
      // <RideContainer rideDetail={item} status={t('myRide.active')} color={color.activeColor} onPress={()=>{navigate('RideActive')}} showDetail={true}/>
      <RideContainerCard
        rideDetail={item}
        onPress={() => {
          navigate('RideActive');
        }}
      />
    );
  };

  const CustomCell = ({index, children}: any) => {
    return (
      <View style={{zIndex: -index, position: 'relative'}}>{children}</View>
    );
  };

  return (
    //   <FlatList
    //    data={activeRide}
    //     keyExtractor={(item) => item.index}
    //       style={{position:'relative'}}
    //       renderItem={({ item, index }) => (
    //           <RideContainerCard  rideDetail={item} index={index}  onPress={()=>{navigate('RideActive')}}/>
    //       )}

    // />
    <>
      <FlatList
        data={activeRide}
        keyExtractor={(item: any) => item.index.toString()}
        style={{position: 'relative'}}
        renderItem={({item, index}) => (
          <RideContainerCard
            rideDetail={item}
            index={index}
            onPress={() => {
              navigate('RideActive');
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

export default ActiveRide;
