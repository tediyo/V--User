import {StyleSheet} from 'react-native';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import fonts from '../../../themes/appFonts';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  whereToButton: {
    borderRadius: 8,
    borderColor: color.darkGrey,
    marginTop: windowHeight(20),
    padding: windowWidth(5),
    width: windowWidth(383),
    height: windowHeight(45),
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    top: 12,
  },
  dropdownManu: {
    borderRadius: 5,
    borderWidth: 0,
    paddingVertical: 10,
  },
  dropdownContainer: {
    width: windowWidth(380),
    borderWidth: 0,
    color: color.alertRed,
    alignSelf: 'center',
  },
  labelStyle: {
    fontFamily: fonts.medium,
    paddingVertical: 10,
  },
  dropdown: {
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  container3: {
    backgroundColor: color.lightGray,
    paddingTop: windowHeight(5),
  },
  containerStyle: {
    backgroundColor: color.primaryText,
    ...external.Pb_30,
    height: windowHeight(580),
  },
  header: {
    alignItems: 'center',
    marginTop: windowHeight(20),
  },
  backBtn: {
    height: windowHeight(32),
    width: windowWidth(48),
    position: 'absolute',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.whiteColor,
    marginTop: windowHeight(16),
    marginHorizontal: windowWidth(10),
    borderColor: color.border,
    borderWidth: 1,
  },
  headerTitle: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT28,
    color: color.primaryText,
  },
  banner: {
    width: '100%',
    height: windowHeight(50),
    backgroundColor: color.whiteColor,
    marginTop: windowHeight(17),
    paddingTop: windowHeight(7),
  },
  bannerTitle: {
    fontFamily: fonts.medium,
    color: color.primaryText,
    textAlign: 'center',
    fontSize: fontSizes.FONT22,
  },

  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: windowHeight(10),
  },
  dropdownWrapper: {
    marginHorizontal: 4,
  },
  dropdownContainer4: {
    height: windowHeight(34),
    width: windowWidth(250),
  },
  dropdownContainer2: {
    height: windowHeight(34),
    width: windowWidth(190),
  },
  dropdown2: {
    borderColor: color.border,
    height: windowHeight(34),
  },
  dropDownText: {
    color: color.primaryText,
    fontFamily: fonts.medium,
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: windowWidth(20),
  },
  subContainer: {
    borderWidth: 1,
    backgroundColor: color.whiteColor,
    borderColor: color.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: windowWidth(300),
  },
  title: {
    color: color.primaryText,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginTop: windowHeight(20),
    marginHorizontal: 5,
  },
  selectDate: {
    color: color.buttonBg,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginTop: windowHeight(8),
    marginBottom: windowHeight(8),
    marginHorizontal: windowWidth(6),
    fontSize: fontSizes.FONT23,
  },
  calander: {
    flex: 1,
    width: '90%',
  },
  dateView: {
    width: windowHeight(32),
    height: windowHeight(32),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  dateText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: fonts.medium,
  },
  timeContainer: {
    flexDirection: 'row',
    height: windowHeight(43),
    marginTop: windowHeight(15),
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: color.border,
    borderRadius: 8,
    backgroundColor: color.whiteColor,
    marginHorizontal: windowWidth(15),
  },
  arrowView: {
    width: windowWidth(110),
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  line: {
    height: windowHeight(42),
    borderRightWidth: 1,
    borderRightColor: color.border,
  },
  time: {
    color: color.buttonBg,
    fontFamily: fonts.medium,
  },
  day: {
    color: 'black',
    fontFamily: fonts.medium,
  },
  buttonView: {
    marginVertical: windowHeight(15),
  },
  closeBtn: {
    position: 'absolute',
    right: windowWidth(0),
  },
  line2: {
    height: windowHeight(20),
    resizeMode: 'contain',
  },
  dateView1: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  calView: {
    marginTop: windowHeight(15),
    marginHorizontal: windowWidth(15),
  },
  btnView: {
    marginTop: windowHeight(10),
    marginHorizontal: windowWidth(15),
    paddingBottom: windowHeight(15),
  },
  horizontalView: {
    paddingHorizontal: windowHeight(22),
    ...external.js_space,
  },
});
export default styles;
