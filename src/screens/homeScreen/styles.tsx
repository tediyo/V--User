import {StyleSheet} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';
import {commonStyles} from '../../styles/commonStyle';
import fonts from '../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    paddingTop: windowHeight(5),
    flex: 1,
  },
  whereToButton: {
    borderRadius: 8,
    ...external.as_center,
    marginTop: windowWidth(15),
    width: windowWidth(348),
    height: windowHeight(50),
    borderColor: color.lightGray,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.lightGray,
    marginBottom: windowHeight(45),
    top: windowHeight(10),
  },
  mainContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
  },
  containerStyle: {
    backgroundColor: color.primaryText,
    ...external.Pb_30,
  },
  horizontalView: {
    paddingHorizontal: windowHeight(100),
    ...external.js_space,
  },
  calenderStyle: {
    height: '85%',
    width: windowWidth(200),
    backgroundColor: color.primaryGray,
    marginHorizontal: windowHeight(8),
  },

  iconView: {
    width: windowHeight(15),
    height: windowHeight(15),
    backgroundColor: color.lightGray,
    borderRadius: windowHeight(15),
    // marginLeft: windowWidth(30),
    marginRight: windowHeight(30),
    top: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapView: {
    marginVertical: windowHeight(2),
    paddingVertical: windowHeight(2),
    height: '100%',
    paddingBottom: windowHeight(280),
    paddingHorizontal: windowWidth(20),
  },
  recentView: {
    backgroundColor: color.lightGray,
    paddingHorizontal: windowHeight(16),
    paddingTop: windowHeight(16),
  },
  viewStyle: {
    backgroundColor: color.lightGray,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: windowHeight(8),
    elevation: 2,
    borderWidth: 1,
    borderColor: color.lightGray,
  },
  chooseAnotherAccount: {
    ...commonStyles.mediumTextBlack12,
    ...external.mh_5,
    fontSize: fontSizes.FONT19,
    color: color.buttonBg,
  },
  spaceing: {
    marginHorizontal: windowWidth(8),
  },
  subtitleText: {
    fontWeight: '400',
    fontSize: fontSizes.FONT14,
    color: color.blackColor,
    lineHeight: windowHeight(22),
  },
  titleText: {
    fontSize: fontSizes.FONT18,
    fontFamily: fonts.extraBold,
    fontWeight: '400',
    lineHeight: windowHeight(22),
    paddingBottom: 4,
  },
  backgroundImage: {
    width: windowWidth(350),
    height: windowHeight(380),
    left: 125,
    zIndex: -10,
    opacity: 1,
  },
});

export default styles;
