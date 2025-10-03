import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../../styles/commonStyle';
import { fontSizes, windowHeight, windowWidth } from '../../../../themes/appConstant';
import color from '../../../../themes/appColors';

const styles = StyleSheet.create({
  texify: {
    ...commonStyles.mediumText23,
    fontWeight: '700',
    fontSize: fontSizes.FONT25,
    color: color.whiteColor,
  },
  logo: {
    width: windowWidth(120),
    height: windowHeight(20),
    resizeMode: 'contain',
    tintColor: color.whiteColor
  }
});
export { styles };
