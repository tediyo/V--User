import { StyleSheet } from 'react-native';
import color from '../../themes/appColors';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';
import fonts from '../../themes/appFonts';
import { fontSizes, windowHeight, windowWidth } from '../../themes/appConstant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightGray,
    width: windowWidth(115),
    borderRadius: 6,
    paddingVertical: windowHeight(10),
    marginHorizontal: windowWidth(12),
    marginTop: windowHeight(16),
    borderWidth: 1
  },
  img: {
    width: windowWidth(75),
    height: windowHeight(25),
  },
  modalTitle: {
    justifyContent: 'space-between',
    marginTop: windowHeight(5),
  },
  verticalLine: {
    height: windowHeight(12),
    borderRightColor: color.border,
    borderRightWidth: 1,
    marginHorizontal: windowWidth(4.5),
    marginVertical: windowHeight(2)
  },
  price: {
    color: color.buttonBg,
    marginHorizontal: windowWidth(5),
    fontFamily: fonts.bold,
    fontSize: fontSizes.FONT22
  },
  priceCut: {
    color: color.regularText,
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular,
    marginVertical: windowHeight(2)
  },
  solidLineView: {
    width: '80%',
    paddingVertical: windowHeight(4.5),
  },
  termsText: {
    ...commonStyles.extraBold,
    ...external.pv_10,
  },
  fourPmText: {
    ...commonStyles.extraBold,
  },
  fiveMinAway: {
    ...commonStyles.extraBold,
    ...external.pv_10,
  },
  viewContainer: {
    ...external.ai_center,
    ...external.js_space,
  },
  time: {
    flexDirection: 'row'
  },
  clock: {
    marginVertical: windowHeight(6),
    marginHorizontal: windowWidth(2),
  },
  carTwo: {
    width: windowHeight(180),
    height: windowWidth(90),
    alignSelf: 'center',
    marginVertical: windowHeight(26),
    marginTop: windowHeight(26),
    resizeMode: 'contain'
  },
  fiftySeven: {
    ...commonStyles.regularText,
    color: color.regularText,
    textDecorationLine: 'line-through',
    paddingHorizontal: windowWidth(5),
  },
  carType: {
    ...commonStyles.extraBold,
    ...external.pt_5,
    ...external.mh_15,
  },
  backBtn: {
    height: windowHeight(32),
    width: windowWidth(48),
    backgroundColor: color.whiteColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginTop: windowHeight(10),
    marginHorizontal: windowWidth(10),
    position: 'absolute',
    zIndex: 1,
    borderWidth: 1,
    borderColor: color.border,
  },
  textInput: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '80%',
    height: '100%',
    color: 'black',
    padding: 0,
    borderWidth: 0,
  },
  coin: {
    justifyContent: 'center',
    marginHorizontal: windowWidth(10),
  },
  inputcontainer: {
    width: '100%',
    height: windowHeight(40),
    flexDirection: 'row',
    marginTop: windowHeight(13),
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.border,
    overflow: 'hidden',
    backgroundColor: color.whiteColor,
  },
  title: {
    color: color.primaryText,
    marginTop: windowHeight(10),
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT20,

  }
});

export { styles };
