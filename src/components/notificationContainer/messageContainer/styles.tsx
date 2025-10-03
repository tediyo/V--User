import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import {external} from '../../../styles/externalStyle';
import fonts from '../../../themes/appFonts';
import {commonStyles} from '../../../styles/commonStyle';

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    ...external.mb_15,
    borderColor: color.primaryGray,
    borderRadius: 6,

    backgroundColor: color.whiteColor,
    elevation: 3,
    paddingVertical: windowHeight(10),
    ...external.fd_row,
    ...external.ph_10,
  },
  viewText: {
    paddingHorizontal: windowWidth(20),
    paddingVertical: windowHeight(14),
    borderRadius: windowHeight(25),
    backgroundColor: color.lightGreen,
    ...external.ai_center,
    ...external.js_center,
  },
  titleText: {
    ...commonStyles.regularText,
    color: color.primaryText,
    fontFamily: fonts.regular,
    fontSize: 16,
    fontWeight:700
  },
  subTitleText: {
    ...commonStyles.regularText,
    color: color.primaryText,
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingTop: windowHeight(2),
  },
  viewWidth: {
    width: windowWidth(20),
  },
});
export {styles};
