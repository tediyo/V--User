import {StyleSheet} from 'react-native';
import {external} from '../../../../../styles/externalStyle';
import appFonts from '../../../../../themes/appFonts';
import {commonStyles} from '../../../../../styles/commonStyle';
import { windowWidth } from '../../../../../themes/appConstant';

const styles = StyleSheet.create({
  newUserContainer: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.mt_12,
    ...external.as_center,
  },
  newUserText: {
    ...commonStyles.regularText,
  },
  signUpText: {
    ...commonStyles.mediumTextBlack12,
    fontFamily: appFonts.bold,
    paddingHorizontal: windowWidth(5),
  },
});

export default styles;
