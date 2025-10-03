import {StyleSheet} from 'react-native';
import color from '../../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import fonts from '../../../../themes/appFonts';
import {center} from '@turf/turf';

const styles = StyleSheet.create({
  mapSection: {
    flex: 0.7,
    backgroundColor: color.buttonBg,
  },
  rideContainer: {
    // position: 'absolute',

    bottom: windowHeight(0),
    width: windowWidth(415),
    height: windowHeight(460),

    borderLeftWidth: 0.3,
    borderRightWidth: 0.3,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderColor: color.whiteColor,
    zIndex: 1,
    alignItems: 'center',
    // left: -70,
  },
  arrivalMessageContainer: {
    position: 'absolute',
    top: -100,
    width: '100%',
    backgroundColor: color.whiteColor,
    padding: windowHeight(20),
    alignItems: 'center',
    zIndex: 1,
    borderRadius: windowWidth(20),
    elevation: 6,
    borderBottomColor: color.red,
    borderWidth: 1,
  },
  arrivalMessageText: {
    color: color.blackColor,
    fontWeight: '600',
    fontSize: fontSizes.FONT21,
  },
  card: {
    position: 'absolute',
    bottom: 100,
    width: '100%',
    height: windowHeight(315),
    flexDirection: 'column',
  },
  subContainer: {
    height: windowHeight(195),
    marginHorizontal: windowWidth(15),
    borderRadius: 5,
    marginVertical: windowHeight(12),
  },
  profileContainer: {
    justifyContent: 'space-between',
    marginHorizontal: windowWidth(15),
    marginVertical: windowHeight(12),
  },
  userImage: {
    height: windowHeight(40),
    width: windowWidth(60),
    resizeMode: 'contain',
    borderRadius: windowWidth(30),
  },
  profileData: {
    marginHorizontal: windowWidth(5),
    marginVertical: 6,
  },
  name: {
    fontFamily: fonts.medium,
  },
  rating: {
    fontFamily: fonts.medium,
  },
  review: {
    color: color.regularText,
    fontFamily: fonts.medium,
  },
  message: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.lightGray,
    borderRadius: 20,
    marginHorizontal: windowWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  call: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.lightGray,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.modelBg,
  },
  modalBgMain: {
    paddingVertical: windowHeight(18),
    paddingHorizontal: windowWidth(5),
    borderRadius: 25,
    borderColor: color.lightRed,
    borderWidth: 2,
  },
  title: {
    textAlign: 'center',
    marginBottom: windowHeight(18),
    fontSize: fontSizes.FONT20,
    fontFamily: fonts.medium,
    marginTop: windowHeight(5),
  },
  box: {
    height: windowHeight(85),
    width: windowWidth(95),
    marginHorizontal: windowWidth(8),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callReason: {
    textAlign: 'center',
    marginTop: windowHeight(12),
    fontSize: 12,
    fontFamily: fonts.regular,
  },
  cancelTitle: {
    textAlign: 'center',
    marginBottom: windowHeight(12),
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT20,
    marginTop: windowHeight(10),
    color: color.lightRed,
  },
  detailView: {
    width: '60%',
    height: windowHeight(50),
    justifyContent: 'center',
  },
  texiNo: {
    fontSize: 18,
    fontFamily: fonts.medium,
  },
  textName: {
    fontFamily: fonts.medium,
  },
  pinView: {
    width: '40%',
    height: windowHeight(52),
    justifyContent: 'center',
  },
  pin: {
    backgroundColor: color.buttonBg,
    paddingVertical: windowHeight(3),
    paddingHorizontal: windowWidth(11),
    borderRadius: 3,
    marginHorizontal: windowWidth(2),
    color: color.whiteColor,
  },
  pinTitle: {
    color: color.primaryText,
    marginHorizontal: windowWidth(15),
  },
  texiDetail: {
    marginHorizontal: windowWidth(15),
  },
  container2: {
    paddingVertical: windowHeight(8),
    paddingHorizontal: windowWidth(12),
    width: windowWidth(378),
    borderRadius: 8,
    marginBottom: windowHeight(8),
  },
  iconContainer: {
    justifyContent: 'center',
    color: color.lightRed,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    color: color.blackColor,
  },
  text: {
    fontFamily: fonts.regular,
    color: color.blackColor,
  },
  border: {
    borderRightWidth: 1,
    borderColor: color.lightRed,
    height: windowHeight(12),
    marginVertical: windowHeight(4),
    marginHorizontal: windowWidth(15),
  },

  star: {
    marginVertical: windowHeight(3),
    marginHorizontal: windowWidth(2),
  },
  TaxiDetail: {
    height: windowHeight(70),
    marginVertical: windowHeight(12),
  },
  close: {
    borderRadius: 15,
    right: windowWidth(12),
    top: windowHeight(16),
    transform: [{translateY: -10}],
    position: 'absolute',
  },
  backBtn: {
    position: 'absolute',
    height: windowHeight(32),
    width: windowWidth(48),
    backgroundColor: color.Transparent,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: color.border,
    borderWidth: 1,
    borderRadius: 8,
    marginTop: windowHeight(8),
    marginHorizontal: windowWidth(8),
  },
  scrollViewContent: {
    paddingBottom: 0,
  },

  map: {
    // height: 600,
    flex: 1,
    marginBottom: 0,
  },
  cancelButton: {
    bottom: -110,
    alignItems: 'center',
    height: windowHeight(220),
    position: 'relative',
    zIndex: 12,
  },
  closeButton: {
    marginTop: windowHeight(25),
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: windowHeight(2),
  },
  container: {
    flex: 1,
    backgroundColor: color.Transparent,
  },
  cancelButtonText: {
    color: color.lightRed,
    fontSize: 16,
    fontWeight: 'bold',
  },
  bgImage: {
    position: 'absolute',
    flex: 1,
    left: windowWidth(220),
    opacity: 0.25,
    width: windowWidth(450),
    height: windowHeight(543),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
  },
});

export default styles;
