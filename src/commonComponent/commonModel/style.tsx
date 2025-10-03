import {StyleSheet} from 'react-native';
import {external} from '../../styles/externalStyle';
import color from '../../themes/appColors';
import {windowHeight} from '../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    ...external.js_center,
    ...external.ai_center,
    backgroundColor: color.modelBg,
  },
  valueBar: {
    backgroundColor: color.whiteColor,
    width: '92%',
    paddingVertical: windowHeight(25),
    borderRadius: 10,
    paddingHorizontal: windowHeight(14),
  },
});

export {styles};
