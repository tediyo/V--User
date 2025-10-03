import {StyleSheet} from 'react-native';
import {windowHeight} from '../../../themes/appConstant';
import color from '../../../themes/appColors';

const styles = StyleSheet.create({
  img: {
    width: '100%',
    height: windowHeight(120),
    resizeMode: 'contain',
  },
  loadingContainer: {
    height: 5,
    width: '100%',
    backgroundColor: color.lightGray,
    borderRadius: 3,
    overflow: 'hidden',
    top: 300,
  },
  brokenLine: {
    height: '100%',
    backgroundColor: color.whiteColor,
  },
});
export {styles};
