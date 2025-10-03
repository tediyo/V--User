import {StyleSheet} from 'react-native';
import color from '../../../themes/appColors';
import {external} from '../../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    height: '9%',
  },
  safeAreaContainer: {
    ...external.fx_1,
    ...external.pt_13,
    backgroundColor: color.whiteColor,
  },
});
export {styles};
