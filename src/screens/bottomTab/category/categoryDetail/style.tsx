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
    ...external.pt_5,
    color: color.categoryTitle,
  },
  img: {
    width: windowWidth(350),
    height: windowHeight(120),
  },
  itemSeparator: {
    width: windowWidth(25),
  },
  readyText: {
    ...commonStyles.mediumTextBlack12,
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT19,
    color: color.lightRed,
  },
  imgBg: {
    height: windowHeight(74),
    width: '100%',
    marginVertical:windowHeight(25),
    marginHorizontal:windowWidth(50)
  },
});
export { styles };
