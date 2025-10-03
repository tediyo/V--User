import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../themes/appConstant';
import {external} from '../../../../../styles/externalStyle';
import color from '../../../../../themes/appColors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },

  modalStyle: {
    backgroundColor: color.lightGreen,
    padding: windowHeight(30),
  },

  button: {
    width: windowHeight(200),
    gap: windowHeight(10),
  },

  mainContainer: {
    backgroundColor: color.darkBlue,
    borderRadius: windowHeight(20),
    padding: windowHeight(1),
  },
  outerContainer: {
    backgroundColor: color.whiteColor,
    width: windowWidth(380),
    height: windowHeight(200),
    borderRadius: windowHeight(8),
    justifyContent: 'center',
  },
  innerContainer: {
    flexDirection: 'column',
  },
  takePicturebuttonContainer: {
    backgroundColor: color.whiteColor,
    height: windowHeight(60),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: windowWidth(20),
  },
  chooseFromGallerybuttonContainer: {
    backgroundColor: color.whiteColor,
    height: windowHeight(48),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: windowWidth(20),
  },
  deleteImagebuttonContainer: {
    backgroundColor: color.whiteColor,
    height: windowHeight(48),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: windowHeight(8),
    borderWidth: windowHeight(1),
    borderColor: color.red,
    width: windowWidth(320),
    marginBottom: windowHeight(20),
  },
  buttonText: {
    fontSize: fontSizes.FONT16,
    color: color.darkBorder,
    paddingLeft: windowWidth(20),
  },
});
