import {StyleSheet} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {commonStyles} from '../../styles/commonStyle';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';
import fonts from '../../themes/appFonts';
import {Colors} from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
  container: {
    width: windowHeight(30),
    height: windowHeight(30),
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 9,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  textInput: {
    flex: 1,
    width: windowWidth(520),
  },
  dottedLine: {
    position: 'absolute',
    borderLeftColor: color.red,
    borderStyle: 'dotted',
    borderLeftWidth: 1,
    left: 11,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeIcon: {
    width: 20,
    height: 20,
    marginLeft: 8,
  },
  viewContainer: {
    backgroundColor: color.whiteColor,
    flex: 1,
    paddingTop: windowHeight(20),
  },
  horizontalView: {
    backgroundColor: color.whiteColor,
    paddingHorizontal: windowHeight(14),
    paddingTop: windowHeight(14),
    height: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderColor: color.red,
    margin: 10,
    marginTop: 60,
    borderWidth: 3,
  },
  subtitleText: {
    fontWeight: '400',
    fontSize: fontSizes.FONT13,
    color: color.blackColor,
    lineHeight: windowHeight(22),
    // width:'85%'
  },
  titleText: {
    fontSize: fontSizes.FONT15,
    fontFamily: fonts.extraBold,
    fontWeight: '500',
    lineHeight: windowHeight(22),
    paddingBottom: 4,
    width: '85%',
  },
  iconView: {
    width: windowHeight(15),
    height: windowHeight(15),
    //backgroundColor: color.lightGray,
    borderRadius: windowHeight(15),
    marginLeft: windowWidth(10),
    marginRight: windowHeight(30),
    top: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapView: {
    //...commonStyles.shadowContainer,
    // backgroundColor: color.whiteColor,
    borderRadius: 6,
    width: windowWidth(420),
    marginVertical: windowHeight(12),
    paddingVertical: windowHeight(10),
  },
  recentView: {
    backgroundColor: color.lightGray,
    paddingHorizontal: windowHeight(3),
    paddingTop: windowHeight(16),
  },
  viewStyle: {
    backgroundColor: color.lightGray,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: windowHeight(8),
    elevation: 2,
    borderWidth: 1,
    borderColor: color.lightGray,
  },
  chooseAnotherAccount: {
    ...commonStyles.mediumTextBlack12,
    ...external.mh_5,
    fontSize: fontSizes.FONT19,
    color: color.buttonBg,
  },
  spaceing: {
    marginHorizontal: windowWidth(8),
  },
  // textInput: {
  //   flex: 1,
  //   height: windowHeight(30),
  //   backgroundColor: color.lightGray,
  //   paddingHorizontal: windowWidth(18),
  //   fontSize: fontSizes.FONT20,
  //   fontFamily: fonts.regular,
  //   color: color.blackColor,
  // },
  locationButton: {
    position: 'absolute',
    right: 0,
    top: windowHeight(5),
    width: windowWidth(40),
    height: windowHeight(40),
  },
  removeButton: {
    position: 'absolute',
    right: windowWidth(0),
    top: windowHeight(30),
    width: windowWidth(45),
    height: windowHeight(40),
    // backgroundColor: color.red,
  },
  userLocationMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: color.whiteColor,
    borderWidth: 3,
    backgroundColor: color.red,
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  map: {
    width: windowWidth(300),
    height: windowHeight(300),
  },
  mapPicker: {
    width: 120,
    height: 120,
  },
  selectButton: {
    marginTop: windowHeight(10),
    padding: windowWidth(10),
    backgroundColor: color.whiteColor,
    borderRadius: 5,
  },
  selectButtonText: {
    fontSize: fontSizes.FONT23,
    color: color.red,
    fontFamily: fonts.semiBold,
  },
  backgroundImage: {
    width: windowWidth(345),
    height: windowHeight(440),
    left: 100,
    top: windowHeight(-30),
    zIndex: -10,
    opacity: 500,
  },
});
export {styles};
