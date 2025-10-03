import {StyleSheet} from 'react-native';
import {commonStyles} from '../../../../styles/commonStyle';
import {external} from '../../../../styles/externalStyle';
import color from '../../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import fonts from '../../../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    ...commonStyles.flexContainer,
  },
  headerContainer: {
    backgroundColor: color.whiteColor,
    height: '11%',
  },
  promoCodeContainer: {
    ...external.mh_20,
    ...external.mt_15,
  },
  promoCodeImageBackground: {
    height: windowHeight(110),
    paddingHorizontal: windowWidth(18),
    paddingVertical: windowHeight(16),
  },
  promoCodeText: {
    ...commonStyles.mediumTextBlack,
    fontSize: fontSizes.FONT21,
    fontWeight: '600',
    fontFamily: fonts.bold,
  },
  promoCodeCodeContainer: {
    backgroundColor: color.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: windowWidth(12),
    paddingVertical: windowHeight(4.5),
    borderRadius: 3,
  },
  promoCodeCodeText: {
    ...commonStyles.regularText,
    color: color.buttonBg,
  },
  promoCodeSubtitle: {
    ...commonStyles.regularText,
  },
  dashedLine: {
    height: 0.1,
    width: '100%',
    borderWidth: 0.8,
    borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(13),
  },
  promoCodeValidityContainer: {
    ...external.fd_row,
    ...external.js_space,
  },
  promoCodeValidityText: {
    ...commonStyles.regularText,
  },
  promoCodeValidityDate: {
    ...external.fg_1,
    ...commonStyles.regularText,
  },
  promoCodeUseNow: {
    ...commonStyles.mediumTextBlack12,
    textDecorationLine: 'underline',
  },
});
export {styles};
