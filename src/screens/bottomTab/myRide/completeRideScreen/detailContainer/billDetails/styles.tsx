import { StyleSheet } from 'react-native';
import { windowHeight, windowWidth } from '../../../../../../themes/appConstant';
import color from '../../../../../../themes/appColors';
import { commonStyles } from '../../../../../../styles/commonStyle';

const styles = StyleSheet.create({
  container: {
    height: 0.1,
    width: '90%',
    borderWidth: 0.8,
    borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(5),
    alignSelf: 'center',
    marginTop: windowHeight(13),
    marginBottom: windowHeight(9),
  },
  viewHeder: {
    paddingHorizontal: windowWidth(24),
    marginTop: windowHeight(9),
  },
  billSummary: {
    ...commonStyles.extraBold,
    color: color.primaryText,
    marginTop: windowHeight(9),
  },
  detailContainerText: {
    paddingHorizontal: windowWidth(24),
    marginBottom: windowHeight(16),
  },
});
export { styles };
