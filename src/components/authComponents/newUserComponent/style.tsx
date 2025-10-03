import {StyleSheet} from 'react-native';
import {external} from '../../../styles/externalStyle';
import {commonStyles} from '../../../styles/commonStyle';
import appFonts from '../../../themes/appFonts';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';

const styles = StyleSheet.create({
  newUserContainer: {
    ...external.fd_row,
    ...external.ai_center,
    marginTop: windowHeight(5),
    ...external.as_center,
  },
  newUserText: {
    ...commonStyles.regularText,
    color: color.blackColor,
    fontWeight: '400',
    fontSize: windowHeight(15),
    marginTop: windowHeight(20),
  },
  signUpText: {
    ...commonStyles.mediumTextBlack12,
    paddingHorizontal: windowWidth(5),
    fontWeight: '400',
    fontSize: windowHeight(15),
    color: color.lightRed,
    marginTop: windowHeight(20),
  },
});

export default styles;
