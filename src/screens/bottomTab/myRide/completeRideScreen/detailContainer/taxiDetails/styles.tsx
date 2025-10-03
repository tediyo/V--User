import { StyleSheet } from 'react-native';
import color from '../../../../../../themes/appColors';
import { windowHeight, windowWidth } from '../../../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: windowHeight(70),
    backgroundColor: color.lightGray,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imgContainer: {
    width: windowWidth(100),
    height: windowHeight(45),
  },
  carIcon: {
    marginHorizontal: windowWidth(5)
  }
});
export { styles };
