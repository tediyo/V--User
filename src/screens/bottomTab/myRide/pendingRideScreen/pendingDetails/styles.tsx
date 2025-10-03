import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../../../styles/commonStyle';
import color from '../../../../../themes/appColors';
import { external } from '../../../../../styles/externalStyle';
import { windowHeight, windowWidth } from '../../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    ...commonStyles.shadowContainer,
    backgroundColor: color.whiteColor,
    marginHorizontal: windowWidth(24),
    paddingVertical: windowHeight(9),
    marginVertical: windowHeight(9),
    borderRadius: 6,
  },
  viewData: {
    backgroundColor: color.buttonBg,
    marginHorizontal: windowWidth(3),
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: windowWidth(8),
    paddingVertical: windowHeight(3),
  },
  pendingViewContainer: {
    ...external.ph_13,
    ...external.pv_10,
    ...external.ai_center,
    ...external.mb_5,
  },
});
export { styles };
