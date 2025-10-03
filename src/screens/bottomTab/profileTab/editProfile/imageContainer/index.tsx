import { Image, Pressable, View } from 'react-native';
import React from 'react';
import { styles } from '../style';
import { Edit } from '../../../../../utils/icons';
import Images from '../../../../../utils/images';
import { useValues } from '../../../../../../App';
import { ImageContainerProps } from './type';
import { windowHeight, windowWidth } from '../../../../../themes/appConstant';

const ImageContainer: React.FC<ImageContainerProps> = ({image,onPress}) => {
  const { bgFullStyle } = useValues();
  return (
    <View style={styles.profileImageContainer}>
      <View>
        <Image style={[styles.profileImage]}  source={typeof(image)=="number"?image:{uri:image}} />
        <View
          style={[styles.editIconContainer, { backgroundColor: bgFullStyle }]}>
          <Pressable onPress={onPress}>
            <Image source={Images.addPicture} style={{width:windowWidth(23),height:windowHeight(22),borderRadius:windowHeight(11)}}/>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ImageContainer;
