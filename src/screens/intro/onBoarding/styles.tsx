import {StyleSheet} from 'react-native';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import fonts from '../../../themes/appFonts';

const styles = StyleSheet.create({
  slideContainer: {
    ...commonStyles.flexContainer,
  },
  languageContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    top: windowHeight(13),
    width: '100%',
    paddingHorizontal: windowWidth(18),
    zIndex: 1,
  },
  imageBackground: {
    width: '100%',
    height: windowHeight(720),
    marginBottom: windowHeight(40),
    resizeMode: 'contain',
  },
  title: {
    ...commonStyles.mediumText23,
    marginTop: windowHeight(28),
    ...external.ti_center,
  },
  description: {
    ...commonStyles.regularText,
    paddingTop: windowHeight(12),
    width: '75%',
    ...external.as_center,
    fontSize: fontSizes.FONT19,
    lineHeight: windowHeight(17),
    ...external.ti_center,
  },
  backArrow: {
    width: windowHeight(50),
    height: windowHeight(50),
    borderRadius: windowHeight(30),
    backgroundColor: color.buttonBg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    bottom: 0,
    position: 'absolute',
  },
  img: {
    width: '100%',
    height: windowHeight(280),
    marginBottom: windowHeight(45),
  },
  activeStyle: {
    width: '7%',
    backgroundColor: color.buttonBg,
  },
  paginationStyle: {
    height: '25%',
  },
  imageBgView: {
    ...commonStyles.flexContainer,
    ...external.js_end,
  },
  flagImage: {
    height: windowHeight(30),
    width: windowWidth(32),
    borderRadius: 15,
  },
  downArrow: {
    paddingVertical: windowHeight(4),
    paddingHorizontal: windowWidth(5),
  },
  dropdownManu: {
    borderRadius: 5,
    borderWidth: 0,
  },
  dropdownContainer: {
    width: windowWidth(180),
    borderWidth: 0,
    color: color.alertRed,
  },
  labelStyle: {
    fontFamily: fonts.medium,
  },
  dropdown: {
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  skipText: {
    color: color.regularText,
    paddingVertical: windowHeight(4),
    fontFamily: fonts.regular,
  },
});
export {styles};
