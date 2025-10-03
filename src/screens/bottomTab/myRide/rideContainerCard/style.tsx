import {StyleSheet} from 'react-native';
import {
  windowWidth,
  windowHeight,
  fontSizes,
} from '../../../../themes/appConstant';
import color from '../../../../themes/appColors';

const styles = StyleSheet.create({
  mainContainer: {
    marginHorizontal: windowWidth(10),
    marginVertical: 5,
    borderRadius: windowHeight(8),
  },
  innerContainer: {
    borderRadius: windowHeight(8),
    backgroundColor: color.whiteColor,
    justifyContent: 'center',
    marginBottom: windowHeight(6),
    paddingHorizontal: windowHeight(8),
    elevation: 2,
  },
  driverProfileContainer: {
    flexDirection: 'row',
    marginTop: windowHeight(20),
    justifyContent: 'space-between',
  },
  driverLeftContainer: {
    flexDirection: 'row',
    gap: windowWidth(6),
  },
  imageContainer: {
    position: 'relative',
    width: windowWidth(58),
    height: windowHeight(58),
  },
  imageStyle: {
    width: windowWidth(58),
    height: windowHeight(58),
    borderRadius: windowHeight(30),
  },
  statusIndicator: {
    position: 'absolute',
    width: windowWidth(10),
    height: windowWidth(10),
    borderRadius: windowHeight(5),
    bottom: windowHeight(3),
    right: windowWidth(4),
  },
  nameContainer: {
    flexDirection: 'column',
  },
  nameText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT16,
    fontWeight: '400',
  },
  carTypeText: {
    color: color.lightGreyText,
    fontSize: fontSizes.FONT13,
    fontWeight: '400',
  },
  rideFareText: {
    color: color.lightRed,
    fontSize: fontSizes.FONT22,
    fontWeight: '400',
  },
  rightContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: windowHeight(17),
  },
  ratingContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: fontSizes.FONT12,
    fontWeight: '400',
    color: color.lightGreyText,
  },
  dateText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT16,
    fontWeight: '400',
  },

  dashedLine: {
    height: windowHeight(0.1),
    width: '100%',
    borderWidth: windowHeight(1),
    borderColor: color.blackColor,
    borderStyle: 'dashed',
    marginVertical: windowHeight(15),
  },
  mainLocationContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: windowWidth(10),
  },
  iconContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: windowHeight(5),
  },
  iconStylePickUp: {
    width: windowWidth(20),
    height: windowHeight(27),
  },
  iconStyleDropOff: {
    width: windowWidth(23),
    height: windowHeight(24),
  },
  iconDashedLine: {
    borderStyle: 'dotted',
    height: windowHeight(50),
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
    borderWidth: windowHeight(0),
    borderRadius: windowHeight(50),
    paddingHorizontal: windowWidth(16),
    width: '100%',
    marginRight: windowWidth(49),
    fontSize: fontSizes.FONT18,
    fontWeight: '400',
    color: color.lightRed,
    elevation: 8,
    backgroundColor: color.whiteColor,
    paddingVertical: windowHeight(5),
  },
  dashContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    paddingRight: windowWidth(15),
    paddingLeft: windowWidth(10),
  },
  rideFareContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: windowHeight(25),
    gap: windowWidth(5),
  },
  rideFareValueText: {
    color: color.lightRed,
    fontSize: fontSizes.FONT22,
    fontWeight: '600',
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
    // height: 40,
    margin: 12,
    // borderWidth: 1,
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
