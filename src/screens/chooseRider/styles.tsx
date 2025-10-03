import { StyleSheet } from 'react-native';
import { external } from '../../styles/externalStyle';
import { commonStyles } from '../../styles/commonStyle';
import color from '../../themes/appColors';
import { windowHeight } from '../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    width: windowHeight(30),
    height: windowHeight(30),
    backgroundColor: color.whiteColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: windowHeight(30),
    marginVertical: windowHeight(4.5),
  },
  titleStyle: {
    ...commonStyles.regularText,
    ...external.ph_10,
    color: color.primaryText,
    width: '88%',
  },
  viewContainer: {
    backgroundColor: color.whiteColor,
    height: '11%',
  },
});
export { styles };
