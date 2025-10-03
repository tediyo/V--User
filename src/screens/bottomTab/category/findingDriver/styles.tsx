import {StyleSheet, Dimensions} from 'react-native';
import {commonStyles} from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import {external} from '../../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import appFonts from '../../../../themes/appFonts';

const styles = StyleSheet.create({
  mainContainer: {
    height: windowHeight(311),
    position: 'relative',
    backgroundColor: color.whiteColor,
    paddingTop: windowHeight(5),
    borderRadius: 60,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: color.whiteColor,
    paddingHorizontal: windowHeight(30),
    width: '100%',
    borderRadius: 10,
    position: 'relative',
  },
  innerContainerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: windowHeight(23),
    width: '100%',
  },
  saveLocationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: windowHeight(5),
    backgroundColor: color.whiteColor,
    width: windowWidth(360),
    height: windowHeight(50),
    borderRadius: windowHeight(8),
    borderColor: color.red,
    borderWidth: 0.5,
    // elevation: 8,
    bottom: 20,
    marginRight: 10,
  },
  textStyle: {
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT20,
    color: color.whiteColor,
    fontWeight: '400',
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
    height: windowHeight(80),
    marginTop: windowHeight(10),
    marginBottom: -18,
    // alignItems: 'center',
  },
  locationContainer: {
    // width:windowWidth(311),
    borderColor: color.blackColor,
    paddingVertical: windowHeight(5),
    paddingHorizontal: windowHeight(20),
    // borderWidth: windowHeight(1),
    borderRadius: windowHeight(8),
    flexDirection: 'row',
    alignItems: 'center',
    height: windowHeight(48),
  },

  locationTextStyle: {
    color: color.blackColor,
    width: windowWidth(340),
    paddingHorizontal: windowWidth(15),
    minHeight: windowHeight(30),
    textAlignVertical: 'center',
    fontSize: fontSizes.FONT16,
  },
  cancelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: windowWidth(10),
    // elevation: 8,
    backgroundColor: color.lightRed,
    height: windowHeight(48),
    width: windowWidth(50),
    justifyContent: 'center',
    borderRadius: windowHeight(8),
    bottom: 20,
  },
  backgroundImageStyle: {
    position: 'absolute',
    height: '80.2%',
    width: '85.6%',
    top: windowHeight(100),
    left: windowHeight(150),
  },
  outerLocationContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapPickerContainer: {
    position: 'absolute',
    top: windowHeight(2),
    right: 0,
  },

  addStopContainer: {
    backgroundColor: color.lightRed,
    borderRadius: windowHeight(30),
    width: windowWidth(60),
    height: windowHeight(48),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  container: {
    width: '100%',
    height: windowHeight(4),
    overflow: 'hidden', // Ensures the animation doesn't overflow the screen
    marginVertical: windowHeight(30),
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingLine: {
    height: windowHeight(4),
    backgroundColor: color.red, // Red color for the lines
  },
  gap: {
    width: windowWidth(20), // Width of the gap between lines
  },
});
export {styles};
