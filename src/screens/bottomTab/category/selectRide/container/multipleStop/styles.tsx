import { StyleSheet } from 'react-native';
import color from '../../../../../../themes/appColors';
import { external } from '../../../../../../styles/externalStyle';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { windowHeight, windowWidth } from '../../../../../../themes/appConstant';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightGreen,
    alignSelf: 'center',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    width: '93%',
    marginHorizontal: windowWidth(20),
    marginBottom: windowHeight(4),
    paddingVertical: windowHeight(13),
  },
  text: {
    ...external.ti_center,
    ...commonStyles.mediumTextBlack12,
    ...external.as_center,
    color: color.buttonBg,
    fontWeight: '500',
  },
});