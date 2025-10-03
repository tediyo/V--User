import { Image, View } from 'react-native';
import React from 'react';
import Images from '../../../../../../utils/images';
import Swiper from 'react-native-swiper';
import { external } from '../../../../../../styles/externalStyle';
import { styles } from './style';

const images = [Images.rangeRover, Images.rangeRoverOne, Images.rangeRoverTwo];

const DriverSlider: React.FC = () => {
  return (
    <Swiper
      height={308}
      width={'100%'}
      removeClippedSubviews={false}
      style={[external.mv_13]}>
      {images.map((image, index) => (
        <View key={index}>
          <Image style={styles.imageContainer} source={image} />
        </View>
      ))}
    </Swiper>
  );
};

export default DriverSlider;
