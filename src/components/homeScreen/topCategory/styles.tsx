import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import {commonStyles} from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import {external} from '../../../styles/externalStyle';
import fonts from '../../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: windowWidth(5),
    height: windowHeight(125),
    backgroundColor: 'transparent',
  },
  mainContainer: {
    justifyContent: 'space-between',
    top: 6,
    flexDirection: 'column',
    height: windowHeight(80),
    borderWidth: 0.3,
    borderRadius: 8,
  },
  itemContainer: {
    // width: windowWidth(230),
  },
  itemText: {
    //...commonStyles.mediumTextBlack12,
    marginLeft: windowWidth(60),
    fontSize: fontSizes.FONT16,
    marginTop: windowWidth(5),
    fontWeight:700
  },
  iconContainer: {
    ...external.fd_row,
    ...external.js_space,
    ...external.mt_10,
    ...external.ai_center,
  },
  arrowContainer: {
    marginTop: windowHeight(-8),
    marginLeft: windowWidth(100),
    ...external.fd_row,
  },
  carImage: {
    width: windowWidth(60),
    resizeMode: 'contain',
    height: windowHeight(100),
    position: 'absolute',
    // right: windowWidth(140),
    bottom: -10,
  },
  itemSeparator: {
    width: windowWidth(9),
  },

  infoText: {
    //...commonStyles.mediumTextBlack12,
    marginLeft: windowWidth(0),

    fontSize: fontSizes.FONT16,
    fontFamily: fonts.semiBold,
  },
  skeletonItem: {
    width: windowWidth(250),
    height: windowHeight(90),
    backgroundColor: color.primaryGray,
    borderRadius: 14,
    borderColor: color.darkGrey,
    borderWidth: 0.8,
  },
  skeletonTitle: {
    margin: 5,
    width: '60%',
    height: 30,
    backgroundColor: color.lightGray,
    borderRadius: 4,
    marginBottom: 8,
  },
  skeletonSubtitle: {
    margin: 5,
    marginBottom: 5,
    marginTop: 0,
    width: '40%',
    height: 20,
    backgroundColor: color.lightGray,
    borderRadius: 4,
  },
});
export {styles};
