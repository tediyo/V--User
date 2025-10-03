import { StyleSheet } from 'react-native';
import { windowHeight } from '../../themes/appConstant';
import color from '../../themes/appColors';
import { external } from '../../styles/externalStyle';
import { commonStyles } from '../../styles/commonStyle';
const styles = StyleSheet.create({
  postionContainer: {
    backgroundColor: color.whiteColor,
    width: '99.5%',
    borderRadius: windowHeight(5),
    paddingHorizontal: windowHeight(10),
    paddingVertical: windowHeight(10),
    marginHorizontal: 1,
    borderTopWidth: 1,
    borderColor: color.lightGray,
    borderTopRightRadius: 0,
    borderTopLeftRadius: 0,
    ...commonStyles.shadowContainer,
  },
  container: {
    marginTop: windowHeight(4),
    width: '100%',
    borderRadius: windowHeight(5),
    paddingLeft: windowHeight(10),
    paddingVertical: windowHeight(10),
    marginHorizontal: 1,
    borderTopWidth: 1,
    borderColor: color.bgLayer,
    position: 'absolute',
    top: 0,
    shadowColor: color.titleText,
    zIndex: 9999,
  },
  topContainer: {
    width: '100%',
    height: windowHeight(40),
    backgroundColor: color.whiteColor,
    marginTop: windowHeight(6),
    borderRadius: windowHeight(5),
    ...external.fd_row,
    ...external.ai_center,
    paddingHorizontal: windowHeight(10),
    borderWidth: 1
  },
  topContainerStyle: {
    width: '100%',
    height: windowHeight(36),
    backgroundColor: color.whiteColor,
    marginTop: windowHeight(6),
    borderRadius: windowHeight(5),
    ...external.fd_row,
    ...external.ai_center,
    ...external.js_space,
    paddingHorizontal: windowHeight(10),
    borderTopRightRadius: 0,
    borderTopLeftRadius: 0,
  },
  icon: {
    marginHorizontal: windowHeight(8),
  },
});
export { styles };
