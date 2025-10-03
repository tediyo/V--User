import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import color from '../../../../themes/appColors';
import {commonStyles} from '../../../../styles/commonStyle';
import {external} from '../../../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
    height: windowHeight(38),
    borderRadius: windowHeight(5),
    marginTop: windowHeight(10),
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: windowHeight(10),
  },
  textInputStyle: {
    ...commonStyles.regularText,
    ...external.ph_8,
    flexGrow: 0.95,
    fontSize: fontSizes.FONT19,
  },
  calenderStyle: {
    height: '65%',
    width: windowWidth(2),
    backgroundColor: color.primaryGray,
    marginHorizontal: windowHeight(8),
  },
});
export {styles};
