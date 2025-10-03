import { StyleSheet } from 'react-native';
import { commonStyles } from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import appFonts from '../../../themes/appFonts';
import { external } from '../../../styles/externalStyle';

const styles = StyleSheet.create({
  imageBackground: {
    width: '100%',
    height: windowHeight(130),
  },
  rotatedText: {
    transform: [{ rotate: '-270deg' }],
    alignSelf: 'flex-end',
    color: color.iconBg,
    fontWeight: '700',
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT21,
    bottom: '50%',
  },
  titleText: {
    ...commonStyles.mediumTextBlack,
    fontSize: fontSizes.FONT17,
  },
  subtitleText: {
    ...commonStyles.regularText,
    fontSize: fontSizes.FONT16,
    paddingLeft: windowWidth(6),
  },
  peopleText: {
    ...commonStyles.mediumTextBlack,
    fontSize: fontSizes.FONT17,
    paddingLeft: windowWidth(12),
  },
  dashedLine: {
    height: 0.1,
    width: '100%',
    borderWidth: 0.8,
    borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(13),
  },
  notDashLine: {
    height: 0.1,
    width: '82%',
    borderWidth: 0.8,
    borderColor: color.primaryGray,
    borderStyle: 'dashed',
    marginVertical: windowHeight(13),
  },
  nameText: {
    ...commonStyles.regularText,
    color: color.primaryText,
  },
  verticleLine: {
    height: '100%',
    width: 1,
    backgroundColor: '#909090',
    marginHorizontal: windowHeight(5),
  },
  fourPerson: {
    ...commonStyles.regularText,
    ...external.mh_5,
    fontWeight: '300',
    color: color.primaryText,
  },
  miniSedanCar: {
    ...commonStyles.regularText,
    ...external.mh_5,
    fontWeight: '300',
    color: color.primaryText,
    fontSize: fontSizes.FONT16,
  },
  itemSeparator: {
    width: windowWidth(27),
    height: windowHeight(9),
  },
});
export { styles };
