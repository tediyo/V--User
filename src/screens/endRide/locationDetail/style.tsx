import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import fonts from '../../../themes/appFonts';
import color from '../../../themes/appColors';

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    marginTop: windowHeight(7),
    justifyContent: 'space-between',
    paddingLeft: windowWidth(17),
    paddingRight: windowWidth(32),
    gap: windowWidth(25),
  },
  iconView: {
    alignItems: 'center',
    height: windowHeight(90),
  },
  verticaldot: {
    height: windowHeight(48),
    borderRightWidth: 1,
    borderStyle: 'dashed',
    borderColor: color.red,
    marginHorizontal: windowWidth(10),
  },
  horizontaldot: {
    width: '100%',
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: color.red,
  },
  inputView: {
    flex: 1,
    justifyContent: 'space-between',
    height: windowHeight(90),
    paddingVertical: windowHeight(3),
  },
  pickup: {
    fontSize: fontSizes.FONT13,
    fontFamily: fonts.regular,
  },
  border: {
    borderStyle: 'dashed',
    borderBottomWidth: 0.5,
    borderColor: color.border,
    height: windowHeight(2.5),
  },
  drop: {
    fontSize: fontSizes.FONT13,
    width: windowWidth(70),
    fontFamily: fonts.regular,
    marginTop: 0,
  },

  text: {
    color: color.darkBorder,
    fontSize: fontSizes.FONT16,
    fontWeight: 400,
  },
});

export default styles;
