import {StyleSheet} from 'react-native';
import color from '../../themes/appColors';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import fonts from '../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownWrapper: {
    marginHorizontal: 4,
  },
  dropdownContainer: {
    height: windowHeight(34),
    width: windowWidth(170),
  },
  dropdown: {
    borderColor: color.border,
    height: windowHeight(34),
  },
  dropDownText: {
    color: color.darkBorder,
    fontFamily: fonts.medium,
  },
  subContainer: {
    alignSelf: 'flex-start',
  },
  title: {
    color: color.darkBorder,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginTop: windowHeight(20),
    marginHorizontal: 5,
  },
  selectDate: {
    color: color.red,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginTop: windowHeight(8),
    marginBottom: windowHeight(8),
    marginHorizontal: windowWidth(6),
    fontSize: 20,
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
    color: color.red,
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
  saveButton: {
    backgroundColor: color.red,
    width: windowWidth(150),
    height: windowHeight(56),
    justifyContent: 'center',
    borderRadius: 20,
    alignSelf: 'center',
    marginVertical: 12,
    elevation: 10,
  },
  saveButtonText: {
    color: color.whiteColor,
    textAlign: 'center',
    fontSize: fontSizes.FONT22,
    fontFamily: fonts.regular,
  },
});
export default styles;
