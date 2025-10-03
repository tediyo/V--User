import { StyleSheet } from 'react-native';
import color from '../../../../themes/appColors';
import { windowHeight } from '../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    height: windowHeight(85),
    backgroundColor: color.whiteColor,
    borderRadius: 6,
    marginTop: windowHeight(10),
    borderWidth: 1,
  },
});
export { styles };
