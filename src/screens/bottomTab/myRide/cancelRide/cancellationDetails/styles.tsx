import { StyleSheet } from 'react-native';
import color from '../../../../../themes/appColors';
import { commonStyles } from '../../../../../styles/commonStyle';
import { windowHeight, windowWidth } from '../../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    marginHorizontal: windowHeight(16),
    marginTop: windowHeight(16),
    borderRadius: 6,
    paddingHorizontal: windowWidth(12),
    paddingVertical: windowHeight(7),
  },
  billText: {
    ...commonStyles.extraBold,
    color: color.primaryText,
  },
  paragraph: {
    ...commonStyles.regularText,
    color: color.primaryText,
  },
});
export { styles };
