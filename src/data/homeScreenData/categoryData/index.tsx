import { ImageSourcePropType } from 'react-native';
import Images from '../../../utils/images';
import { RootStackParamList } from '../../../navigation/types';
export const topCategory: Array<{
  id: number;
  title: string;
  img: ImageSourcePropType;
  screenName: keyof RootStackParamList;
}> = [
    {
      id: 0,
      title: 'home.ride',
      img: Images.sportsCar,
      screenName: 'LocationDrop',
    },

    {
      id: 1,
      title: 'home.outstation',
      img: Images.categoryTwo,
      screenName: 'OutStation',
    },
    {
      id: 2,
      title: 'home.rental',
      img: Images.sportsCar,
      screenName: 'SelectRide',
    },
  ];
