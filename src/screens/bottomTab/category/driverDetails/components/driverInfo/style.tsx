import { StyleSheet } from 'react-native';
import { external } from '../../../../../../styles/externalStyle';
import color from '../../../../../../themes/appColors';
import { commonStyles } from '../../../../../../styles/commonStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../../themes/appConstant';
import fonts from '../../../../../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    marginTop: windowHeight(10),
  },
  profileContainer: {
    width: '100%',
    height: windowHeight(650),

    borderRadius: windowHeight(9),
    ...external.pv_10,
  },
  profileImage: {
    ...external.as_center,
    height: '40%',
    width: '40%',
    resizeMode: 'cover',
    // position: 'absolute',
    // top: windowHeight(-40),
    // borderRadius: 70,
  },
  profileName: {
    ...external.as_center,
    ...commonStyles.extraBold,
    color: color.primaryText,
    // paddingTop: windowHeight(20),
  },
  driverDetailItem: {
    ...external.fd_row,
    ...external.js_space,
    ...external.ai_center,

    ...external.ph_20,
    ...external.pv_10,
    marginVertical: windowHeight(25),
    marginHorizontal: windowWidth(30),
    borderRadius: windowHeight(20),
    backgroundColor: color.red,
  },
  detailTextContainer: {
    ...external.fd_row,
    ...external.mt_12,
    ...external.mh_20,
    ...external.mt_25,
  },
  detailNumber: {
    // ...commonStyles.mediumTextBlack12,
    ...external.ti_center,
    marginTop: windowHeight(-20),
    fontFamily: fonts.extraBold,
    fontWeight: '900',
    color: color.whiteColor,
    fontSize: fontSizes.FONT24,
  },
  vehicleContainer: {
    width: '90%',
    height: windowHeight(75),
    alignSelf: 'center',
    marginTop: windowHeight(10),
    paddingVertical: windowHeight(20),
    marginBottom: windowHeight(20),
    ...external.js_space,
    ...external.ai_center,
  },
  vehicleText: {
    ...commonStyles.regularText,
    fontSize: fontSizes.FONT19,
  },
  colorCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  vehicleNumber: {
    ...commonStyles.extraBold,
    ...external.pt_5,
    fontSize: fontSizes.FONT23,
  },
  imgStyle: {
    width: windowWidth(80),
    height: windowHeight(100),
    resizeMode: 'contain',
  },
});
export { styles };
