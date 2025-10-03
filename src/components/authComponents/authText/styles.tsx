import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';
import color from '../../../themes/appColors';

const styles = StyleSheet.create({
  container:{
    position: 'relative',
    marginTop: windowHeight(13),
    // paddingLeft: windowWidth(50)

  },
  transformLine: {
    transform: [{rotate: '-90deg'}],
    height: windowHeight(50),
    width: windowWidth(120),
    position: 'absolute',
    left: windowWidth(-50),
    top: windowHeight(55),
    marginVertical: windowHeight(5),
  },
  title: {
    ...commonStyles.mediumText23,
    fontSize: windowHeight(32),
    fontWeight: 700,
  },
  subtitle: {
    ...commonStyles.regularText,
    color: color.lightGreyText,
    fontSize: windowHeight(15),
    fontWeight: 300,
    paddingLeft: windowWidth(4),
  },
});

export default styles;
