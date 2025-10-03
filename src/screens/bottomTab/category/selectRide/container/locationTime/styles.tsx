import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { external } from '../../../../../../styles/externalStyle';
import { windowHeight, windowWidth } from '../../../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    ...commonStyles.shadowContainer,
    paddingVertical: windowHeight(9),
    borderRadius: 6,
    ...external.fd_row,
    ...external.ai_center,
    paddingHorizontal: windowWidth(6),
  },
  textContainer: {
    ...commonStyles.mediumTextBlack12,
    ...external.ph_5,
    paddingRight: windowWidth(4.5),
  },
  locationContainer: {
    ...commonStyles.shadowContainer,
    paddingVertical: windowHeight(9),
    borderRadius: 6,
    ...external.fd_row,
    ...external.ai_center,
    paddingHorizontal: windowHeight(9),
  },
});
export { styles };
