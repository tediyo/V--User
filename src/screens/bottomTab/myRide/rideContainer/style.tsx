import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import {commonStyles} from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';
import {external} from '../../../../styles/externalStyle';
import fonts from '../../../../themes/appFonts';

const styles = StyleSheet.create({
  addressContainer: {
    backgroundColor: color.lightRed,
    shadowColor: color.blackColor,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
    borderRadius: 6,
    paddingHorizontal: windowWidth(24),
    paddingVertical: windowHeight(12),
  },
  dashedLine: {
    height: 0,
    top: 40,
    width: windowWidth(350),
    borderWidth: 1.9,
    borderColor: color.lightRed,
    borderStyle: 'dashed',
    paddingLeft: windowWidth(10),
  },
  iconStar: {
    marginHorizontal: windowWidth(3),
    marginVertical: windowHeight(3),
  },
  pickUpLocationStyles: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
    color: color.primaryText,
  },
  itemStyle: {
    ...commonStyles.regularText,
    fontWeight: '300',
    fontSize: fontSizes.FONT16,
    color: color.primaryText,
  },
  container: {
    // marginHorizontal: windowWidth(7),
    ...external.mt_10,
    top:0,
  },
  rideInfoContainer: {
    width: '100%',
    height: '75%',
    backgroundColor: color.whiteColor,
    borderRadius: windowHeight(8),
    paddingTop: windowHeight(16),
    paddingLeft: windowWidth(27),
  },
  profileInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  profileImage: {
    width: windowWidth(60),
    height: windowHeight(60),
    resizeMode: 'cover',
    borderRadius: windowHeight(30),
  },
  profileTextContainer: {
    // marginLeft: windowWidth(4),
    padding: windowHeight(10),
  },
  profileName: {
    fontSize: fontSizes.FONT16,
    color: color.blackColor,
    fontWeight:600
  },
  carInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    top: windowHeight(70),
    // marginLeft:windowWidth(68)
  },
  carInfoText: {
    ...commonStyles.regularText,
    color: color.lightRed,
    fontSize: 13,
  },
  ratingText: {
    fontSize: windowHeight(13),
  },
  tripImage: {
    width: windowWidth(68),
    height: windowHeight(68),
    resizeMode: 'contain',
  },
  tripTextContainer: {
    ...external.ph_13,
  },
  bgImage: {
    position: 'absolute',
    flex: 1,
    left: windowWidth(220),
    opacity: 0.12,
    width: '100%',
    height: '100%',
  },

  tripCostText: {
    // ...commonStyles.mediumTextBlack,
    color: color.darkBorder,
  },
  tripDateText: {
    ...commonStyles.regularText,
    fontWeight: '200',
    color: color.lightRed,
  },
  colorCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  // iconContainer: {
  //   ...external.fd_row,
  //   ...external.js_space,
  //   ...external.mh_20,
  // },

  verticleLine: {
    height: '100%',
    width: 1,
    backgroundColor: color.border,
    marginHorizontal: windowHeight(5),
  },
  mapContainer: {
    width: '100%',
    height: windowHeight(150),
    borderRadius: 6,
    marginTop: windowHeight(9),
  },
  iconStart: {
    marginTop: 2,
    ...external.fd_row,
    ...external.js_space,
    ...external.as_center,
    width: 70,
    marginRight: 5,
  },
  iconsContainer: {
    flexDirection: 'row',
    marginLeft: 'auto',
    alignItems: 'center',
  },
  message: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.lightRed,
    borderRadius: 20,
    marginHorizontal: windowWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  verticalLine: {
    borderWidth: windowHeight(1),
    borderColor: color.red,
    borderStyle: 'solid',
    height: windowHeight(30),
  },
  rightContainer: {
    flexDirection: 'row',
    gap: windowWidth(17),
    marginTop: windowHeight(30),
    paddingRight: windowWidth(10),
  },
  call: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.lightRed,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneIcon: {
    width: windowWidth(40),
    height: windowHeight(38),
    resizeMode: 'contain',
    left: 10,
  },
  chatIcon: {
    width: windowWidth(45),
    height: windowHeight(45),
    resizeMode: 'contain',
  },
  iconContainer: {
    gap: windowWidth(17),
    flexDirection: 'row',
    zIndex: 999,
    position: 'absolute',
    right: 10,
    top: 10,
    alignItems: 'center',
  },
  icon: {
    marginHorizontal: 10,
  },
  statusIndicator: {
    position: 'absolute',
    width: windowWidth(10),
    height: windowHeight(10),
    borderRadius: windowHeight(5),
    bottom: windowHeight(6),
    right: windowWidth(4),
  },
  TaxiDetail: {
    height: windowHeight(70),
    marginVertical: windowHeight(12),
  },
});

export {styles};
