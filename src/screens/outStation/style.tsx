import { StyleSheet } from 'react-native';
import { commonStyles } from '../../styles/commonStyle';
import { windowHeight, windowWidth } from '../../themes/appConstant';
import { external } from '../../styles/externalStyle';
import color from '../../themes/appColors';

const styles = StyleSheet.create({
  container: {
    width: windowWidth(125),
    height: windowHeight(80),
    backgroundColor: color.whiteColor,
    borderRadius: 6,
    ...external.mv_10,
    ...external.ai_center,
    ...external.js_center,
    borderWidth: 1,
    borderColor: color.primaryGray,
    ...commonStyles.shadowContainer,
  },
  img: {
    width: windowWidth(70),
    height: windowHeight(42),
    ...external.rm_contain,
  },
  viewContainer: {
    backgroundColor: color.alertBg,
    borderRadius: 5,
    ...external.ai_center,
    ...external.js_center,
    ...external.fd_row,
    paddingVertical: windowHeight(10),
    ...external.mt_20,
    ...external.mh_20,
  },
  fareStyle: {
    ...commonStyles.mediumTextBlack12,
    color: color.alertRed,
    paddingHorizontal: windowHeight(5),
  },
  textContainer: {
    ...commonStyles.regularText,
    ...external.mt_10,
    ...external.ph_20,
    color: color.primaryText,
  },
  infoIcon: {
    position: 'absolute',
    top: 7,
    left: 7
  }
});
export { styles };
