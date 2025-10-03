import { ImageBackground, Pressable, Text, View } from 'react-native';
import React from 'react';
import { styles } from '../style';
import { external } from '../../../../../styles/externalStyle';
import color from '../../../../../themes/appColors';
import { RightArrow } from '../../../../../utils/icons';
import { useValues } from '../../../../../../App';

const CategoryItem: React.FC = ({ item, onPress }) => {
  const { t } = useValues();
  return (
    <View>
      <Pressable onPress={onPress}>
        <ImageBackground
          resizeMode="stretch"
          style={styles.imgBg}
          source={item.img}>
          <View style={[external.mt_10, external.mh_20]}>
            <Text style={[styles.readyText]}>{t(item.title)}</Text>
            <Text style={[styles.textContainer]}>{t(item.subtitle)}</Text>
            <View style={[external.mt_15]}>
              <RightArrow iconColor={color.whiteColor} />
            </View>
          </View>
        </ImageBackground>
      </Pressable>
    </View>
  );
};

export default CategoryItem;
