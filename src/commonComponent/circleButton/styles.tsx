import {StyleSheet} from 'react-native';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.darkBlue,
    height: windowHeight(46),
    // elevation: 10,
    ...external.ai_center,
    ...external.js_center,
    width:windowWidth(46)
  },
});
export {styles};
