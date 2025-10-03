import {StyleSheet} from 'react-native';
import {windowHeight} from '../../../themes/appConstant';
import color from '../../../themes/appColors';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    elevation: 1,
    borderWidth: 1,
    borderColor: color.primaryGray,
    borderRadius: 6,
    paddingVertical: windowHeight(10),
  },
});
export {styles};
