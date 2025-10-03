import {StyleSheet} from 'react-native';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressableContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    borderRadius: windowHeight(20),
  },
  innerAlertContainer: {
    flex: 1,
    borderRadius: windowHeight(8),
    position: 'relative',
  },
  bodyContainer: {
    paddingVertical: windowHeight(5),
    flex: 0.6,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: windowWidth(30),
    gap: windowHeight(10),
  },
  textContainer: {
    color: color.lightRed,
    fontSize: fontSizes.FONT16,
    textAlign: 'center',
  },
  buttonOkStyle: {
    position: 'absolute',
    bottom: windowHeight(40),
    right: windowWidth(40),
    backgroundColor: color.whiteColor,
    paddingHorizontal: windowWidth(7),
    height: windowHeight(30),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: windowHeight(5),
    borderColor: color.blackColor,
    borderWidth: windowHeight(1),
  },
  buttonOkAloneStyle: {
    // position:'absolute',
    // bottom:40,
    // right:40,
    backgroundColor: color.lightRed,
    paddingHorizontal: 7,
    height: windowHeight(48),
    width: windowWidth(110),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: windowHeight(8),
    borderColor: color.blackColor,
    borderWidth: windowHeight(0),
  },
  buttonTextStyle: {
    fontSize: fontSizes.FONT20,
    color: color.whiteColor,
  },
  buttonCancelStyle: {
    position: 'absolute',
    bottom: windowHeight(30),
    right: windowWidth(30),
    width: windowWidth(110),
    backgroundColor: color.lightRed,
    paddingHorizontal: windowWidth(15),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: windowHeight(8),
    borderColor: color.blackColor,
    borderWidth: windowHeight(0),
    paddingVertical: windowHeight(6),
  },
  headerTextStyle: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT24,
    fontWeight: '600',
  },
  alertMessageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  buttonConfirmStyle: {
    backgroundColor: color.lightRed,
    position: 'absolute',
    bottom: windowHeight(30),
    left: windowWidth(30),
    paddingHorizontal: windowWidth(15),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: windowWidth(8),
    borderColor: color.blackColor,
    borderWidth: windowHeight(0),
    paddingVertical: windowHeight(6),
  },
});

export {styles};
