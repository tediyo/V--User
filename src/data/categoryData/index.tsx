import {ImageSourcePropType} from 'react-native';
import Images from '../../utils/images';
import {RootStackParamList} from '../../navigation/types';

export const categoryData: Array<{
  id: number;
  img: ImageSourcePropType;
  title: string;
  screenName: string;
  capacity: number;
  luggageCapacity: number;
  baseFare: number;
  perKmRate: number;
  perMinuteRate: number;
}> = [
  {
    id: 1,
    title: 'Economy',
    img: Images.rideBg,
    screenName: 'EconomyScreen',
    capacity: 4,
    luggageCapacity: 2,
    baseFare: 120,
    perKmRate: 50,
    perMinuteRate: 0.2,
  },
  {
    id: 2,
    title: 'Luxury',
    img: Images.rental,
    screenName: 'LuxuryScreen',
    capacity: 4,
    luggageCapacity: 3,
    baseFare: 230,
    perKmRate: 75,
    perMinuteRate: 0.5,
  },
  {
    id: 3,
    title: 'SUV',
    img: Images.rental,
    screenName: 'SUVScreen',
    capacity: 6,
    luggageCapacity: 4,
    baseFare: 150,
    perKmRate: 60,
    perMinuteRate: 0.3,
  },
  {
    id: 4,
    title: 'Van',
    img: Images.outStation,
    screenName: 'VanScreen',
    capacity: 8,
    luggageCapacity: 6,
    baseFare: 180,
    perKmRate: 80,
    perMinuteRate: 0.35,
  },
];
