import {ImageSourcePropType} from 'react-native';
import Images from '../../../utils/images';
import color from '../../../themes/appColors';

export const sliderData: Array<{
  id: number;
  img: ImageSourcePropType;
  color: string;
}> = [
  {
    id: 0,
    img: Images.homeBanner,
    color: '#005841',
  },
  {
    id: 1,
    img: Images.homeBannerTwo,
    color: color.whiteColor,
  },
];
