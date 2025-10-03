import { StyleSheet } from 'react-native';
import appFonts from '../../../themes/appFonts';
import color from '../../../themes/appColors';
import { fontSizes, windowHeight, windowWidth } from '../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightGray,
    height: windowHeight(40),
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: appFonts.medium,
    fontSize: fontSizes.FONT20,
    color: color.primaryText,
    fontWeight: '400',
    paddingHorizontal: windowWidth(6),
  },
});

export default styles;
