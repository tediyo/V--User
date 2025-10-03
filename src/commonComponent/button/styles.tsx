import {StyleSheet} from 'react-native';
import {windowHeight} from '../../themes/appConstant';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.darkBlue,
    height: windowHeight(46),
    // elevation: 10,
    borderRadius: 6,
    ...external.ai_center,
    ...external.js_center,
  },
});
export {styles};
