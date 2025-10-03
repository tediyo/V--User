import { StyleSheet } from 'react-native';
import { fontSizes, windowHeight, windowWidth } from '../../../../themes/appConstant';
import { external } from '../../../../styles/externalStyle';
import { commonStyles } from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';

const styles = StyleSheet.create({
  container: {
    marginTop: windowHeight(7),
  },
  cargoText: {
    ...commonStyles.mediumTextBlack12,
    ...external.mt_10,
    fontSize: fontSizes.FONT19,
  },
  cargoView: {
    height: windowHeight(80),
    width: '100%',
    backgroundColor: color.whiteColor,
    borderRadius: 6,
    marginTop: windowHeight(7),
    borderWidth: 1,
    borderColor: color.border
  },
  dashedBorder: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: windowHeight(3),
    borderColor: color.regularText,
    height: windowHeight(69),
    marginTop: windowHeight(5),
    marginHorizontal: windowHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    ...commonStyles.regularText,
    ...external.mt_3,
  },
  selectedImage: {
    width: windowWidth(440),
    height: windowHeight(80),
    borderRadius: 5,
    resizeMode: 'cover'
  },
});
export { styles };
