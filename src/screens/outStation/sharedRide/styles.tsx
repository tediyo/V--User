import {StyleSheet} from 'react-native';
import color from '../../../themes/appColors';
import {windowHeight} from '../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    marginVertical: windowHeight(14),
    borderRadius: windowHeight(5),
    paddingVertical: windowHeight(5),
  },
});
export {styles};
