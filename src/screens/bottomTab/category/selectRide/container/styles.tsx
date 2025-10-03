import { StyleSheet } from 'react-native';
import { external } from '../../../../../styles/externalStyle';
import color from '../../../../../themes/appColors';
import { commonStyles } from '../../../../../styles/commonStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../themes/appConstant';
import fonts from '../../../../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    ...external.fx_1,
  },
  mainContainer: {
    width: '100%',
    height: '30%',
    position: 'absolute',
    bottom: 0,
    justifyContent: 'flex-end',
    flex: 1,
    alignSelf: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  popupContainer: {
    shadowColor: color.blackColor,
    borderRadius: 4,
    ...commonStyles.shadowContainer,
    ...external.pv_10,
    width: windowWidth(430),
    overflow: 'hidden'

  },
  dataContainer: {
    backgroundColor: color.lightGray,
    width: 82,
    borderRadius: 6,
    paddingVertical: 12,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: color.lightGray

  },
  selectedDataContainer: {
    backgroundColor: color.selectPrimary,
    borderColor: color.buttonBg,
    borderWidth: 1,
  },
  imageItem: {
    width: 63,
    height: 28
  },
  lineContainer: {
    width: '80%',
    paddingVertical: 5
  },
  titleContainer: {
    width: '90%',
    backgroundColor: color.border,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    alignSelf: 'center',
    marginTop: 10,
  },
  modalContain: {
    alignItems: 'center',
    position: 'absolute',
    flex: 1,
    justifyContent: 'center',
  },
  popupHeader: {
    ...external.fd_row,
    ...external.js_space,
    ...external.ph_10,
    ...external.pt_15,
    ...external.Pb_10,
  },
  popupHeaderText: {
    ...commonStyles.regularText,
    fontSize: fontSizes.FONT19,
    color: color.primaryText,
  },
  changeText: {
    ...commonStyles.mediumTextBlack12,
    color: color.buttonBg,
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  solidLine: {
    marginVertical: 1,
  },
  locationContainer: {
    ...external.ph_20,
    ...external.pt_5,
    ...external.fd_row,
    ...external.mt_10,
    ...external.mb_10,
  },
  locationIconContainer: {
    width: windowHeight(24),
    height: windowHeight(24),
    backgroundColor: color.lightGreen,
    borderRadius: windowHeight(24),
    ...external.ai_center,
    ...external.js_center,
  },
  locationTextContainer: {
    ...external.mh_5,
  },
  locationTitle: {
    ...commonStyles.mediumTextBlack12,
    ...external.mt_2,
    fontSize: fontSizes.FONT19,
  },
  locationAddress: {
    ...commonStyles.regularText,
    ...external.mt_3,
    width: windowWidth(300),
    lineHeight: windowHeight(18),
  },
  confirmButtonContainer: {
    ...external.mv_15,
  },
  choosePackage: {
    ...commonStyles.extraBold,
    ...external.pt_5,
    ...external.mh_15,
  },
  titleVehicle: {
    color: color.primaryText,
    marginVertical: windowHeight(5),
    marginHorizontal: windowWidth(20),
    fontFamily: fonts.medium
  },
  total: {
    color: color.primaryText,
    fontFamily: fonts.medium
  },
  carTwo: {
    width: 205,
    height: 76,
    alignSelf: 'center',
    marginVertical: 20,
    marginTop: 40,
  },
  close: {
    borderRadius: 15,
    right: 0,
    top: windowHeight(8),
    transform: [{ translateY: -10 }],
    position: 'absolute',
  },
  backBtn: {
    height: windowHeight(32),
    width: windowWidth(48),
    position: 'absolute',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: color.lightGray,
    marginTop: windowHeight(10),
    marginHorizontal: windowWidth(10),
  }
});
export { styles };