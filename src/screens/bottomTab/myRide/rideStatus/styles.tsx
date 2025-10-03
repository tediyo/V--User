import {StyleSheet} from 'react-native';
import color from '../../../../themes/appColors';
import {commonStyles} from '../../../../styles/commonStyle';
import {windowHeight, windowWidth} from '../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    marginHorizontal: windowHeight(8),
    alignItems: 'center',
    width: windowWidth(120),
    maxHeight: windowHeight(50),
    height: windowHeight(48),
    justifyContent: 'center',
    marginBottom: windowHeight(6),
    borderRadius: windowHeight(8),
    paddingHorizontal: windowHeight(8),
    elevation: 8,
  },
});
export {styles};
