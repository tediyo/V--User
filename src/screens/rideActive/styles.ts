import {StyleSheet} from 'react-native';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import fonts from '../../themes/appFonts';
import TaxiDetails from '../bottomTab/myRide/completeRideScreen/detailContainer/taxiDetails';
import {external} from '../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapSection: {
    flex: 1,
  },
  card: {
    borderTopLeftRadius: 53,
    borderTopRightRadius: 53,
    position: 'absolute',
    bottom: windowHeight(-32),
    //borderWidth:0,
    width: windowWidth(416.8),
    paddingLeft: windowWidth(0),
    //paddingRight:windowWidth(0),
    height: windowHeight(425),
    left: -1.5,
    //flexDirection: 'column',
  },
  TaxiDetail: {
    height: windowHeight(60),
    marginVertical: windowHeight(12),
  },
  bgImage: {
    position: 'absolute',
    flex: 1,

    left: windowWidth(220),
    opacity: 0.2,
    width: '100%',
    height: '100%',
    justifyContent: 'center', // Center content if needed
    alignItems: 'center', // Center content if needed
  },
  solidLine: {
    marginLeft: windowWidth(20),
    bottom: windowHeight(15),
    width: windowWidth(375),
  },
  subContainer: {
    height: windowHeight(396),
    // height: windowHeight(195),
    marginHorizontal: windowWidth(0),
    borderRadius: 5,
    //backgroundColor:color.lightRed,
    //marginVertical: windowHeight(0)
  },
  CardContainer: {
    backgroundColor: color.whiteColor,
    height: windowHeight(396),
    borderTopWidth: 4,
    borderLeftWidth: 0.3,
    borderRightWidth: 0.3,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderColor: color.lightRed,
  },
  profileContainer: {
    justifyContent: 'space-between',
    ...external.ai_center,
    marginHorizontal: windowWidth(15),
    marginTop: windowHeight(25),
    marginBottom: windowHeight(10),
    height: windowHeight(70),
  },
  userImage: {
    height: windowHeight(70),
    width: windowWidth(70),
    resizeMode: 'contain',
    borderRadius: 1000,
    borderWidth: 1,
    borderColor: color.darkGrey,
  },
  colorCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  profileData: {
    marginHorizontal: windowWidth(5),
    marginVertical: 6,
  },
  name: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT16,
  },
  rating: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT16,
    color: color.darkGrey1,
    fontWeight: 700,
    marginLeft: 5,
  },
  review: {
    color: color.darkBorder,
    top: 3,
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT12,
    marginLeft: 3,
  },
  message: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.whiteColor,
    borderRadius: 20,
    marginHorizontal: windowWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  call: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.whiteColor,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneIcon: {
    width: windowWidth(40),
    height: windowHeight(40),
    resizeMode: 'contain',
  },
  chatIcon: {
    width: windowWidth(45),
    height: windowHeight(45),
    resizeMode: 'contain',
  },
  iconContainer: {
    gap: windowWidth(17),
    flexDirection: 'row',
    zIndex: 999,
    position: 'absolute',
    right: 10,
    top: 10,
    alignItems: 'center',
  },
  verticalLine: {
    borderWidth: windowHeight(1),
    borderColor: color.lightRed,
    borderStyle: 'solid',
    left: -4,
    // width:windowWidth(0.1),
    height: windowHeight(30),
  },

  modalBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.modelBg,
  },
  modalBgMain: {
    paddingVertical: windowHeight(16),
    paddingHorizontal: windowWidth(20),
    borderRadius: 10,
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
  detailsContainer: {
    height: windowHeight(85),
    width: windowWidth(95),
    marginHorizontal: windowWidth(8),
  },
  // detailsText:{
  //     color: color.whiteColor,

  // },
  customContainer: {
    flexDirection: 'row', // Arrange items in a row
    justifyContent: 'space-between', // Create space between the two texts
    width: '100%', // Ensure it spans the full width
    paddingHorizontal: 16, // Optional: Add padding on both sides
    marginVertical: windowHeight(10), // Optional: Add margin for spacing
  },
  customText: {
    color: color.darkBorder,
    fontSize: fontSizes.FONT16,
    fontWeight: '500',
  },
  customTextValue: {
    color: color.red,
    fontSize: 16,
    fontWeight: '500',
  },
  // cancelTitle: {
  //     textAlign: 'center',
  //     marginBottom: windowHeight(12),
  //     fontFamily: fonts.medium,
  //     fontSize: fontSizes.FONT20,
  //     marginTop: windowHeight(10),
  // },
  detailView: {
    width: '60%',
    height: windowHeight(50),
    justifyContent: 'center',
  },
  texiNo: {
    fontSize: fontSizes.FONT1818,
    fontFamily: fonts.medium,
    top: windowHeight(9),
  },
  carPrice: {
    fontSize: fontSizes.FONT18,
    fontFamily: fonts.medium,
    top: windowHeight(9),
    paddingLeft: windowWidth(135),
  },
  textName: {
    fontFamily: fonts.medium,
    top: windowHeight(9),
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
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontFamily: fonts.regular,
  },
  border: {
    borderRightWidth: 1,
    borderRightColor: color.primaryGray,
    height: windowHeight(12),
    marginVertical: windowHeight(4),
    marginHorizontal: windowWidth(15),
  },
  star: {
    marginVertical: windowHeight(5),
    marginHorizontal: windowWidth(5),
    ...external.js_space,
    // alignSelf: 'center',
    ...external.fd_row,
    width: 60,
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
    marginTop: windowHeight(10),
    marginHorizontal: windowWidth(18),
  },

  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
  },
  marker: {
    backgroundColor: color.red,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  markerText: {
    color: 'white',
    fontWeight: 'bold',
  },
  markerLeg: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 15,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: color.red,
    alignSelf: 'center',
    marginTop: -2,
  },
});
export default styles;
