import {StyleSheet} from 'react-native';
import {
  windowWidth,
  windowHeight,
  fontSizes,
} from '../../../../themes/appConstant';
import color from '../../../../themes/appColors';

const styles = StyleSheet.create({
  outerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: '100%',
    // marginHorizontal:windowWidth(10)
  },
  mainContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: color.whiteColor,
    marginHorizontal: windowWidth(10),
    borderRadius: windowHeight(35),
    borderColor: color.blackColor,
    borderWidth: windowHeight(1),
  },
  driverDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: windowHeight(25),
    paddingLeft: windowWidth(15),
  },
  leftContainer: {
    flexDirection: 'row',
    gap: windowWidth(7),
  },
  imageStyle: {
    width: windowWidth(70),
    height: windowHeight(70),
    borderRadius: windowHeight(40),
  },
  driverNameContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: windowHeight(17),
  },
  driverNameText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT16,
    fontWeight: '400',
  },
  ratingText: {
    color: color.lightGreyText,
    fontSize: windowHeight(12),
    fontWeight: '400',
  },

  rightContainer: {
    flexDirection: 'row',
    gap: windowWidth(17),
    marginTop: windowHeight(30),
    paddingRight: windowWidth(20),
  },
  verticalLine: {
    borderWidth: windowHeight(1),
    borderColor: color.blackColor,
    borderStyle: 'solid',
    // width:windowWidth(0.1),
    height: windowHeight(30),
  },
  phoneIcon: {
    width: windowWidth(33),
    height: windowHeight(33),
    marginTop: windowHeight(5),
  },
  chatIcon: {
    width: windowWidth(43),
    height: windowHeight(40),
  },
  solidLineContainer: {
    paddingHorizontal: windowWidth(30),
  },
  solidLine: {
    height: 0.1,
    borderWidth: windowHeight(1),
    borderColor: color.darkBlue,
    borderStyle: 'solid',
    marginVertical: windowHeight(20),
    width: '100%',
  },
  carDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  carDetailInnerContainer: {
    flexDirection: 'row',
    gap: windowWidth(10),
    alignItems: 'flex-start',
    paddingLeft: windowWidth(10),
  },
  taxiImage: {
    width: windowWidth(70),
    height: windowHeight(70),
    resizeMode: 'contain',
  },
  plateNumberText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT18,
    fontWeight: '400',
  },
  plateNumberContainer: {
    flexDirection: 'column',
    gap: windowHeight(9),
  },
  rideFareText: {
    color: color.lightRed,
    fontSize: fontSizes.FONT21,
    fontWeight: '400',
  },
  carModelContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: windowHeight(5),
    paddingRight: windowWidth(20),
  },
  carModelText: {
    color: color.lightGreyText,
    fontSize: fontSizes.FONT16,
    fontWeight: '400',
  },
  mapContainer: {
    width: '100%',
    marginTop: windowHeight(37),
    paddingHorizontal: windowWidth(12),
  },
  mapStyle: {
    width: '100%',
    paddingTop: windowHeight(30),
    height: windowHeight(230),
  },
  mainLocationContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: windowWidth(10),
    marginTop: windowHeight(35),
    paddingLeft: windowWidth(30),
  },
  iconContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  iconStylePickUp: {
    width: windowWidth(20),
    height: windowHeight(27),
  },
  iconStyleDropOff: {
    width: windowWidth(26),
    height: windowHeight(24),
  },
  iconDashedLine: {
    borderStyle: 'dotted',
    height: windowHeight(67),
    borderLeftWidth: windowHeight(1.5),
    marginHorizontal: windowHeight(5),
    borderLeftColor: color.lightRed,
  },
  locationContainer: {
    flexDirection: 'column',
    paddingRight: windowWidth(35),
    flex: 1,
    gap: windowHeight(38),
  },
  locationText: {
    backgroundColor: color.whiteColor,
    borderWidth: windowHeight(0),
    borderRadius: windowHeight(10),
    paddingHorizontal: windowWidth(16),
    width: '100%',
    marginRight: windowWidth(49),
    fontSize: fontSizes.FONT18,
    fontWeight: '400',
    color: color.lightRed,
    elevation: 8,
    minHeight: windowHeight(42),
    textAlignVertical: 'center',
  },
  dashContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    paddingRight: windowWidth(15),
    paddingLeft: windowWidth(10),
  },
  buttonText: {
    color: color.whiteColor,
    fontSize: windowHeight(24),
    fontWeight: '400',
  },
  buttonContainer: {
    width: windowWidth(225),
    height: windowHeight(41),
    backgroundColor: color.lightRed,
    borderWidth: windowWidth(0),
    borderRadius: windowHeight(50),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonOuterContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: windowHeight(60),
  },
  cancelReasonContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: windowHeight(15),
    paddingLeft: windowWidth(35),
  },
  cancelReasonText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT20,
    fontWeight: '400',
  },
  cancelReasonHeader: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT24,
    fontWeight: '600',
  },
  dateText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT16,
  },
  rideFareContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rideFareValueText: {
    color: color.lightRed,
    fontSize: fontSizes.FONT22,
    fontWeight: '700',
  },

  ratingContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: windowWidth(300),
    height: windowHeight(200),
    // alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: color.red,
  },
  buttonClose: {
    backgroundColor: color.red,
  },
  modalText: {
    textAlign: 'center',
    color: color.darkGrey1,
    fontSize: 16,
    maxHeight: 100,
  },

  input: {
    margin: 12,
    paddingBottom: 0,
    color: color.darkGrey1,
    borderBottomWidth: 1,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export {styles};
