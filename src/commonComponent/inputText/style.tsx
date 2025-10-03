import {StyleSheet} from 'react-native';
import appFonts from '../../themes/appFonts';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {commonStyles} from '../../styles/commonStyle';
import {external} from '../../styles/externalStyle';
import color from '../../themes/appColors';

const style = StyleSheet.create({
  container: {
    ...commonStyles.mediumTextBlack12,
    paddingHorizontal: 10,
  },
  title: {
    color: color.darkBorder,
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT19,
    paddingBottom: windowHeight(5),
  },
  textInputContainer: {
    height: windowHeight(48),
    width: windowWidth(362),
    ...external.fd_row,
    ...external.ai_center,
    paddingHorizontal: windowHeight(3),
    borderRadius: windowHeight(20),
    borderWidth: 0.8,
    elevation: 5,
  },
  textInputColor: {
    color: color.blackColor,
    fontFamily: appFonts.regular,
    width: '85%',
    fontSize: fontSizes.FONT16,
    paddingHorizontal: windowHeight(15),
    flexGrow: 0.8,
  },
  additionalInputContainer: {},
  inputWrapper: {
    height: 50, // Fixed height for both input and error message
    position: 'relative',
  },
  errorText: {
    position: 'absolute',
    bottom: 0,
    left: 10,
    color: 'red',
    fontSize: 12,
  },
});

export {style};
