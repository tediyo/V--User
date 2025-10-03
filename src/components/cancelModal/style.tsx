import {StyleSheet} from 'react-native';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';

const styles = StyleSheet.create({
  modalContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  outerContainer: {
    // marginTop:windowHeight(143),
    height: windowHeight(550),
    width: windowWidth(392),
    backgroundColor: color.whiteColor,
    borderRadius: windowHeight(8),
    paddingVertical: windowHeight(2),
    // marginBottom:windowHeight()
  },
  innerContainer: {
    height: '100%',
    width: '100%',
    backgroundColor: color.whiteColor,
    borderRadius: windowHeight(20),
    position: 'relative',
  },
  backgroundImageContainer: {
    height: '100%',
    width: '100%',
    position: 'absolute',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: windowHeight(26),
  },
  headerText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT24,
  },
  reasonOuterConatiner: {
    marginTop: windowHeight(25),
    flexDirection: 'column',
  },
  imageStyle: {
    width: windowWidth(200),
    height: windowHeight(420),
    opacity: 0.2,
    left: 180,
    top: 60,
  },
  reasonInnerContainer: {
    width: '100%',
    paddingHorizontal: windowWidth(25),
    flexDirection: 'column',
  },
  reasonText: {
    color: color.darkBorder,
    fontSize: fontSizes.FONT16,
  },
  textContainer: {
    // marginBottom:windowHeight(20)
  },
  buttonOuterContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: windowHeight(15),
  },
  buttonContainer: {
    width: windowWidth(305),
    height: windowHeight(48),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.lightRed,
    borderRadius: windowHeight(8),
    borderWidth: windowHeight(0),
  },
  buttonText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT24,
  },
});

export {styles};
