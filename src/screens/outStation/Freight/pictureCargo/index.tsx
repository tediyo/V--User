import { Text, View, TouchableOpacity, Alert, Image } from 'react-native';
import React, { useState } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import { Download } from '../../../../utils/icons/index';
import { styles } from './styles';
import { useValues } from '../../../../../App';
import { pictureCargo, upload } from '../../../../constant/index';
import color from '../../../../themes/appColors';

const PictureCargo = () => {
  const { textColorStyle, isDark, bgContainer } = useValues();
  const [image, setimage] = useState(null);

  const openImagePicker = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 300,
      quality: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
      } else if (response.errorMessage) {
      } else if (response.assets && response.assets.length > 0) {
        const source = { uri: response.assets[0].uri };
        setimage(source.uri)
      } else {
      }
    });
  };

  return (
    <TouchableOpacity activeOpacity={1} onPress={openImagePicker}>
      <Text style={[styles.cargoText, { color: textColorStyle }]}>
        {pictureCargo}
      </Text>
      <View style={[styles.cargoView, { backgroundColor: bgContainer, borderColor: isDark ? color.darkBorder : color.border }]}>

        {image ? (
          <Image source={{ uri: image }} style={styles.selectedImage} />
        ) : (
          <>
            <View style={styles.dashedBorder}>
              <Download />
              <Text style={styles.uploadText}>{upload}</Text>
            </View>
          </>
        )}
      </View>

    </TouchableOpacity>
  );
};

export default PictureCargo;
