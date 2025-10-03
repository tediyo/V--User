import {StyleSheet} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import {commonStyles} from '../../styles/commonStyle';
import {external} from '../../styles/externalStyle';
import color from '../../themes/appColors';
import fonts from '../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    width: windowHeight(30),
    height: windowHeight(30),
    backgroundColor: color.whiteColor,
    borderColor: color.primaryGray,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: windowHeight(5),
  },
  textContainer: {
    ...external.as_center,
    //...commonStyles.mediumText23,
    // type PromoCodeListProp = <NativeStackNavigationPro></NativeStackNavigationPro><RootStackParamList>;

    fontWeight: '900',
    fontSize: fontSizes.FONT24,
    textAlign: 'center',
    left: windowWidth(120),
  },
  viewContainer: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.pt_15,
    ...external.mh_20,
    top: 40,
  },
});
export {styles};
