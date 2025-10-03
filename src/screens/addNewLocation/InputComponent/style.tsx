import { StyleSheet } from 'react-native';
import appFonts from '../../../themes/appFonts';
import { fontSizes, windowHeight , windowWidth} from '../../../themes/appConstant';
import { commonStyles } from '../../../styles/commonStyle';
import { external } from '../../../styles/externalStyle';
import color from '../../../themes/appColors';

const style = StyleSheet.create({
  container: {
    ...commonStyles.mediumTextBlack12,
    color: color.regularText,
    marginTop: windowHeight(16),
  },
  title: {
    color: color.whiteColor,
    fontFamily: appFonts.semiBold,
    fontSize: fontSizes.FONT19,
    paddingBottom: windowHeight(5),
  },
  textInputContainer: {
    backgroundColor: color.darkBlue,
    height: windowHeight(55),
    width: windowWidth(365),
    left:windowWidth(40),
    ...external.fd_row,
    ...external.ai_center,
    marginVertical: windowHeight(1),
    paddingHorizontal: windowHeight(3),
    borderRadius: windowHeight(20),
    marginTop: windowHeight(3),
    borderWidth: 1,
  },
  textInputColor: {
    color: color.blackColor,
    fontFamily: appFonts.regular,
    width: '85%',
    fontSize: fontSizes.FONT16,
    paddingHorizontal: windowHeight(5),
    flexGrow: 0.8,
  },
  additionalInputContainer:{
    
  },

  
  
});

export { style };
