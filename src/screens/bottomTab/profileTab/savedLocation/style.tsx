import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../../styles/commonStyle';
import { external } from '../../../../styles/externalStyle';
import color from '../../../../themes/appColors';
import { fontSizes, windowHeight, windowWidth } from '../../../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    ...commonStyles.flexContainer,
  },
  headerContainer: {
    backgroundColor: color.whiteColor,
  },
  listItemContainer: {
    backgroundColor: color.whiteColor,
    ...commonStyles.shadowContainer,
    borderRadius: 6,
    marginTop: windowHeight(10),
    paddingHorizontal: windowWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: windowHeight(9),
  },
  iconContainer: {
    width: windowHeight(36),
    height: windowHeight(36),
    backgroundColor: color.lightGray,
    borderRadius: windowHeight(36),
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsContainer: {
    ...external.mh_8,
    width: '60%',
  },
  addressContainer: {
    backgroundColor: color.whiteColor,
    ...commonStyles.shadowContainer,
    borderRadius: 6,
    paddingHorizontal: windowWidth(24),
    paddingVertical: windowHeight(11.5),
  },
  dashedLine: {
    height: 0.1,
    width: '100%',
    borderWidth: windowWidth(0.8),
    borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(13),
  },
  pickUpLocationStyles: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
    color: color.primaryText,
  },
  itemStyle: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
  },
});
export { styles };
