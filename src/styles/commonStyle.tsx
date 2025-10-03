import {StyleSheet} from 'react-native';
import appFonts from '../themes/appFonts';
import color from '../themes/appColors';
import {fontSizes, windowHeight} from '../themes/appConstant';
import {external} from './externalStyle';

const commonStyles = StyleSheet.create({
  regularTextTypes: {
    fontFamily: appFonts.regular,
    fontSize: fontSizes.FONT17,
    color: color.blackColor,
    fontWeight: '400',
  },
  regularTextCoupon: {
    fontFamily: appFonts.regular,
    fontSize: fontSizes.FONT17,
    color: color.whiteColor,
    fontWeight: '400',
  },
  regularText: {
    fontFamily: appFonts.regular,
    fontSize: fontSizes.FONT17,
    color: color.whiteColor,
    fontWeight: '400',
  },
  regularTextBigBlack: {
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT27,
    color: color.primaryText,
    fontWeight: '500',
  },
  mediumTextBlack: {
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT20,
    color: color.whiteColor,
    fontWeight: '500',
  },
  mediumTextBlackText: {
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT20,
    color: color.lightRed,
    fontWeight: '500',
  },
  buttonText: {
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT23,
    color: color.whiteColor,
    fontWeight: '500',
  },
  extraBold: {
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT19,
    color: 'white',
    fontWeight: '500',
  },
  mediumTextBlack12: {
    fontWeight: '400',
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT17,
    color: color.primaryText,
  },
  mediumText23: {
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT23,
    color: color.blackColor,
    fontWeight: '500',
  },
  flexContainer: {
    ...external.fx_1,
  },
  flexEndContainer: {
    backgroundColor: 'white',
  },
});
export {commonStyles};
