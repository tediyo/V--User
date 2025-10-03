import { StyleSheet } from 'react-native';
import color from '../../themes/appColors';
import { windowHeight } from '../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    marginVertical: windowHeight(16),
    borderRadius: 6,
    paddingVertical: windowHeight(5),
  },
});
export { styles };
