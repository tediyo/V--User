import {StyleSheet} from 'react-native';
import {commonStyles} from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import {windowHeight, windowWidth} from '../../../../themes/appConstant';
import {external} from '../../../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    ...commonStyles.flexContainer,
  },
  headerContainer: {
    backgroundColor: color.whiteColor,
    height: '11%',
  },
  appPagesContainer: {
    width: '90%',
    backgroundColor: color.whiteColor,
    marginTop: windowHeight(16),
    borderRadius: 6,
    marginHorizontal: windowHeight(16),
    paddingHorizontal: windowWidth(16),
    paddingVertical: windowHeight(9),
  },
  listItemContainer: {
    ...external.fd_row,
    ...external.ai_center,
    marginVertical: windowHeight(9),
  },
  iconContainer: {
    width: windowHeight(33),
    height: windowHeight(33),
    backgroundColor: color.lightGray,
    borderRadius: windowHeight(33),
    ...external.ai_center,
    ...external.js_center,
  },
  listItemText: {
    ...commonStyles.regularText,
    color: color.primaryText,
    marginHorizontal: windowHeight(8),
    flexGrow: 0.95,
  },
});
export {styles};
