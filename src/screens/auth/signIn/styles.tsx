import { StyleSheet } from 'react-native';
import appFonts from '../../../themes/appFonts';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import { external } from '../../../styles/externalStyle';
import { commonStyles } from '../../../styles/commonStyle';
const styles = StyleSheet.create({
  countryCodeContainer: {
    width: windowWidth(89),
    height: windowHeight(39),
    backgroundColor: color.lightGray,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: color.border,
  },
  phoneNumberInput: {
    width: windowWidth(326),
    height: windowHeight(39),
    backgroundColor: color.textInputColor,
    borderRadius: windowHeight(4),
    marginHorizontal: windowHeight(5),
    justifyContent: 'center',
    paddingHorizontal: windowHeight(9),
    flex: 1,
    alignSelf: "stretch",
    
  },
  rememberMeText: {
    fontWeight: '400',
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT16,
    color: color.primaryText,
  },
  forgotPasswordText: {
    fontWeight: '400',
    fontFamily: appFonts.medium,
    color: color.buttonBg,
    fontSize: fontSizes.FONT16,
  },
  newUserContainer: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.mt_12,
    ...external.as_center,
  },
  newUserText: {
    ...commonStyles.regularText,
  },
  signUpText: {
    ...commonStyles.mediumTextBlack12,
    fontFamily: appFonts.bold,
    paddingHorizontal: windowHeight(4),
  },
  rememberTextView: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.mt_5,
    ...external.js_space,
  },
  invalidPhoneNumber:{
    fontWeight: '400',
    fontFamily: appFonts.medium,
    color: color.lightRed,
    fontSize: fontSizes.FONT18,
    marginHorizontal: windowHeight(8),
    marginVertical: windowHeight(5),
    paddingHorizontal: windowHeight(10),
   

  },
  img: {
    height: windowHeight(28),
    width: windowHeight(90),
  },
  buttonContainer:{
    marginTop:windowHeight(61),
    ...external.ai_center

  }
});

export default styles;