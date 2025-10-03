import {StyleSheet} from 'react-native';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {external} from '../../styles/externalStyle';
import color from '../../themes/appColors';
import {commonStyles} from '../../styles/commonStyle';

const styles = StyleSheet.create({
  container: {
    width: windowWidth(50),
    height: windowHeight(35),
    ...external.ai_center,
    ...external.js_center,
    borderRadius: 6,
    backgroundColor: '#32A284',
    borderColor: color.whiteColor,
    ...commonStyles.shadowContainer,
    elevation: 3,
    borderWidth: 1,
  },
  menuItemContent: {
    borderRadius: 6,
    width: '100%',
    ...external.fx_1,
    ...external.ai_center,
    ...external.js_center,
  },
});

export default styles;
