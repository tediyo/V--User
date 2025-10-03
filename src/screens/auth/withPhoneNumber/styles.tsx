import {StyleSheet} from 'react-native';
import color from '../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    color: color.darkBlue,
    marginBottom: 5,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    fontSize: 16,
    color: color.darkBorder,
    marginRight: 10,
    marginTop: -3,
  },
  plusSign: {
    position: 'absolute',
    flex: 1,
    //top:23,

    top: windowHeight(-40),
    left: windowWidth(230),
    opacity: 0.2,
    width: windowWidth(217),
    height: windowHeight(217),
    justifyContent: 'center', // Center content if needed
    alignItems: 'center',
  },
  plusSign2: {
    position: 'absolute',
    flex: 1,
    //top:23,

    top: windowHeight(515),
    left: windowWidth(298),
    opacity: 0.2,
    width: windowWidth(100),
    height: windowHeight(100),
    justifyContent: 'center', // Center content if needed
    alignItems: 'center',
  },
  plusSign3: {
    position: 'absolute',

    //top:23,

    top: windowHeight(170),
    left: windowWidth(340),
    opacity: 0.2,
    width: windowWidth(53),
    height: windowHeight(53),
    justifyContent: 'center', // Center content if needed
    alignItems: 'center',
  },
  container: {
    //  paddingBottom: windowHeight(50),
    //width:windowWidth(100),
    //  paddingTop: windowHeight(0),
    borderRadius: 0,
    borderWidth: 0,
    // flex: 1,
    width: '100%',

    height: 535,
  },
  title: {
    fontSize: 24,
    color: color.darkBlue,
    textAlign: 'center',
    marginVertical: 0,
  },
  subtitle: {
    fontSize: 16,
    color: color.lightGray,
    textAlign: 'center',
  },
  topBorder: {
    borderTopWidth: 42, // Set the width of the top border
    borderTopColor: color.blackColor,
  },
  textInput: {
    backgroundColor: color.whiteColor,
  },
  ButtonContainer: {
    paddingTop: windowWidth(25),
    paddingLeft: windowWidth(70),
  },
  errorText: {
    // color: color.whiteColor,
    // fontSize: 15,
    // marginTop: windowHeight(0),
    // marginLeft: 10,

    color: color.lightRed, // or whatever color you need for errors
    fontSize: 12,
    // height: windowHeight(5), // Adjust the height based on your UI design
    marginTop: 0,
  },

  BtnAndInputcontainer: {
    flex: 1,
    // justifyContent: 'center',
    padding: 16,
  },
  horizontalContainer: {
    flexDirection: 'row', // Arrange children horizontally
    alignItems: 'center', // Align vertically centered
    height: 60,
    marginTop: 30,
  },
  inputContainer: {
    flex: 7, // 80% width
    marginHorizontal: 10, // Optional, for spacing between input and button
    fontSize: fontSizes.FONT16,
  },
  buttonContainer: {
    flex: 3, // 20% width
  },

  button: {
    flex: 1,
    // justifyContent: 'center',
    // paddingVertical: 0,
    paddingHorizontal: 5,
    backgroundColor: 'white',
  },

  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 0,
    // paddingBottom:50
  },
});

export default styles;
