import {StyleSheet} from 'react-native';
import {windowHeight} from '../../themes/appConstant';
import color from '../../themes/appColors';

const styles = StyleSheet.create({
  verticalLine: {
    height: '100%',
    width: 1,
    backgroundColor: color.red,
    marginHorizontal: windowHeight(5),
    borderRadius: windowHeight(3),
    borderBottomEndRadius: windowHeight(8),
  },
});
export {styles};
