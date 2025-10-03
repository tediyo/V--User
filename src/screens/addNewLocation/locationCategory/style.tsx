import {StyleSheet} from 'react-native';
import color from '../../../themes/appColors';
import {external} from '../../../styles/externalStyle';
import {windowHeight, windowWidth} from '../../../themes/appConstant';

const style = StyleSheet.create({
  container: {
    ...external.fd_row,
    ...external.ai_center,
    backgroundColor: color.whiteColor,
    paddingHorizontal: windowHeight(15),
    borderRadius: 10,
    left:windowWidth(12),
    marginTop: windowHeight(19),
    marginRight: windowHeight(14),
    borderWidth: 2,
    borderColor: color.primaryGray,
    paddingVertical: windowHeight(6.5),
    elevation: 1,
  
  },
});

export {style};
