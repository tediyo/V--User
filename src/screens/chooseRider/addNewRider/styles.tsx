import { StyleSheet } from 'react-native';
import { windowHeight } from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import { commonStyles } from '../../../styles/commonStyle';
import { external } from '../../../styles/externalStyle';

const styles = StyleSheet.create({
  viewContainer: {
    position: 'absolute',
    bottom: 0,
    width: '90%',
    alignSelf: 'center',
    marginBottom: windowHeight(25),
  },
  textContainer: {
    ...commonStyles.regularText,
    ...external.mt_15,
    ...external.ph_20,
    color: color.primaryText,
  },
  inputContainer: {
    ...commonStyles.shadowContainer,
    ...external.mv_10,
    ...external.mh_20,
    ...external.ph_20,
    ...external.pv_15,
    borderRadius: 6,
  },
});
export { styles };
