import {StyleSheet} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {commonStyles} from '../../styles/commonStyle';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';
import appFonts from '../../themes/appFonts';
const styles = StyleSheet.create({
  dropOffLocationStyles: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
    color: color.lightRed,
    borderWidth: windowHeight(2),
    borderColor: color.blackColor,
    paddingVertical: windowHeight(5),
    borderRadius: windowHeight(4),
    width: windowWidth(290),
    paddingHorizontal: windowWidth(10),
  },
  dashedLine: {
    height: 4,
    width: '10%',
    // borderWidth: 0.8,
    // borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(8),
  },
  pickUpLocationStyles: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
    color: color.lightRed,
    borderWidth: windowHeight(2),
    borderColor: color.blackColor,
    paddingVertical: windowHeight(5),
    borderRadius: windowHeight(4),
    width: windowWidth(290),
    paddingHorizontal: windowWidth(10),
  },
  addressContainer: {
    position: 'relative',
    ...external.fd_row,
    height: windowHeight(200),
  },
  icon: {
    borderStyle: 'dotted',
    height: windowHeight(30),
    //borderHeight:windowHeight(45),
    borderLeftWidth: 1,
    marginHorizontal: windowHeight(5),
    borderLeftColor: color.lightRed,
  },
  // mainLocationContainer:{
  //   width:'100%',
  //   gap:windowHeight(15),
  //   marginTop:20,
  //   alignItems:"center",

  // },
  outerLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // locationContainer:{
  //    width:windowWidth(311),
  //   borderColor:color.blackColor,
  //   paddingVertical: windowHeight(5),
  //   paddingRight:windowWidth(30),
  //   paddingHorizontal: windowWidth(20),
  //   borderWidth:windowHeight(2),
  //   borderRadius: windowHeight(10),
  //   flexDirection:'row',
  //   alignItems:'center',
  //   height:windowHeight(48)
  // },

  // locationTextStyle:{
  //   color: color.whiteColor,
  //   width:windowWidth(301),
  // },

  gpsContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  lineAndIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  line: {
    height: 20, // Adjust the height as needed
    width: 1,
    backgroundColor: color.whiteColor,
    marginHorizontal: 5, // Adjust space between line and icon
  },
  // mapPickerContainer:{
  //   position:'absolute',
  //   top:2,
  //   right:0
  // },
  mainContainer: {
    height: windowHeight(506),
    borderRadius: 20,
    position: 'relative',
    backgroundColor: color.primaryText,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: color.lightRed,
    paddingHorizontal: windowHeight(20),
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'relative',
  },
  innerContainerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: windowHeight(23),
  },
  saveLocationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: windowHeight(5),
  },
  textStyle: {
    fontFamily: appFonts.semiBold,
    fontSize: windowHeight(20),
    color: color.whiteColor,
    fontWeight: '500',
  },
  spinnerStyle: {
    marginTop: windowHeight(23),
    color: color.darkPurple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    alignItems: 'center',
  },
  mainLocationContainer: {
    width: '100%',
    // gap: windowHeight(15),
    alignItems: 'center',
  },
  locationContainer: {
    position: 'relative',
    width: windowWidth(325),
    backgroundColor: color.whiteColor,
    marginBottom: windowHeight(10),
    paddingVertical: windowHeight(10),
    paddingHorizontal: windowHeight(45),
    paddingLeft: windowHeight(15),
    marginLeft: windowHeight(-35),
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationContainerDrop: {
    width: windowWidth(325),
    backgroundColor: color.whiteColor,
    borderColor: color.whiteColor,
    paddingVertical: windowHeight(10),
    paddingHorizontal: windowHeight(20),
    paddingLeft: windowHeight(15),
    marginLeft: windowHeight(-35),
    flexDirection: 'row',
    alignItems: 'center',
  },

  locationTextStyle: {
    color: color.blackColor,
    backgroundColor: color.whiteColor,
    fontSize: fontSizes.FONT17,
  },
  cancelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backgroundImageStyle: {
    position: 'absolute',
    height: '80.2%',
    width: '85.6%',
    top: windowHeight(100),
    left: windowHeight(150),
  },

  mapPickerContainer: {
    position: 'absolute',
    top: 10,
    right: 0,
  },
});
export {styles};
