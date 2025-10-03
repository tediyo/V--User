import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../../styles/commonStyle';
import { external } from '../../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import fonts from '../../../../themes/appFonts';
import color from '../../../../themes/appColors';

const styles = StyleSheet.create({
  textContainer: {
    ...commonStyles.regularText,
    paddingTop: windowHeight(2),
    ...external.ph_5,
    color: color.sliderColor,
    fontSize: fontSizes.FONT17,
  },
  img: {
    width: windowWidth(350),
    height: windowHeight(120),
    marginTop: windowHeight(5),
  },
  itemSeparator: {
    width: windowWidth(25),
  },
  readyText: {
    ...commonStyles.mediumText23,
    ...external.ph_5,
    ...external.mt_5,
    color: color.readyText,
    fontFamily: fonts.bold,
    fontSize: fontSizes.FONT21,
  },
});
export { styles };
