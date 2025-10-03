import { StyleSheet } from 'react-native';
import color from '../../../../../../themes/appColors';
import { windowHeight } from '../../../../../../themes/appConstant';
import { commonStyles } from '../../../../../../styles/commonStyle';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingHorizontal: windowHeight(12),
    marginHorizontal: 7,
    paddingVertical: windowHeight(7),
  },
  separator: {
    height: '80%',
    width: 1,
    backgroundColor: color.primaryGray,
    marginHorizontal: windowHeight(10),
  },
  titleText: {
    ...commonStyles.mediumTextBlack,
  },
  kmText: {
    ...commonStyles.mediumTextBlack,
    color: color.buttonBg,
  },
});
