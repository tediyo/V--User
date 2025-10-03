import {StyleSheet} from 'react-native';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import {windowHeight, windowWidth} from '../../../themes/appConstant';
import color from '../../../themes/appColors';

const styles = StyleSheet.create({
  textContainer: {
    ...commonStyles.regularText,
    ...external.pt_5,
    color: color.regularText,
  },
  img: {
    width: windowWidth(350),
    height: windowHeight(120),
  },
});
export {styles};
