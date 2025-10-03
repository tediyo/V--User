import {StyleSheet} from 'react-native';
import {fontSizes, windowHeight, windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';
// import appColors from "../../../theme/appColors";
// import { windowHeight, fontSizes, windowWidth } from "../../../theme/appConstant";

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  outerContainer: {
    flex: 1,
    position: 'relative',
    marginTop: windowHeight(14),
    borderWidth: windowWidth(1),
    borderColor: color.darkGrey,
    borderTopLeftRadius: windowHeight(35),
    borderTopRightRadius: windowHeight(35),
  },
  topContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: windowHeight(30),
    gap: windowWidth(31),
  },
  profileStyle: {
    height: windowHeight(90),
    width: windowWidth(90),
  },
  nameTextStyle: {
    color: color.blackColor,
    fontSize: fontSizes.FONT22,
    fontWeight: 600,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStar: {
    width: windowWidth(20),
    height: windowHeight(20),
  },
  ratingText: {
    color: color.darkGrey1,
    fontSize: fontSizes.FONT16,
    marginLeft:5
  },
  midContainer: {
    marginHorizontal: windowWidth(30),
    marginTop: windowHeight(32),
    flexDirection: 'column',
    gap: windowHeight(20),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowTitleText: {
    color: color.darkGrey1,
    fontSize: fontSizes.FONT20,
    fontWeight: 300,
  },
  rowValueText: {
    color: color.blackColor,
    fontSize: fontSizes.FONT20,
    fontWeight: 500,
  },
  paymentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: windowHeight(30),
    marginRight: windowWidth(40),
  },
  paymentMethod: {
    backgroundColor: color.lightRed,
    maxWidth: windowWidth(250),
    width: windowWidth(120),
    height: windowHeight(50),
    borderRadius: windowHeight(35),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT20,
  },
  submitContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: windowHeight(25),
  },
  submitButton: {
    backgroundColor: color.red,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: windowWidth(366),
    height: windowHeight(48),
    borderRadius: windowHeight(8),
  },
  submitText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT24,
  },
  containerReview: {
    marginTop: windowHeight(22),
    alignSelf: 'center',
  },
  starIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },


  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width:windowWidth(300),
    height:windowHeight(200),
    // alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: color.red,
  },
  buttonClose: {
    backgroundColor: color.red,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'center',
    color:color.darkGrey1,
    fontSize:16,
    maxHeight:100,
    
  },

  input: {
    // height: 40,
    margin: 12,
    // borderWidth: 1,
    paddingBottom: 0,
    color:color.darkGrey1,
    borderBottomWidth:1
  },
});
export default styles;
