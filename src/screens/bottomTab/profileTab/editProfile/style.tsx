import {StyleSheet} from 'react-native';
import color from '../../../../themes/appColors';
import {external} from '../../../../styles/externalStyle';
import {fontSizes, windowHeight, windowWidth} from '../../../../themes/appConstant';
import appFonts from '../../../../themes/appFonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: windowHeight(13),
  },
  headerContainer: {
    backgroundColor: color.whiteColor,
    height: '15%',
  },
  profileImageContainer: {
    alignSelf: 'center',
    marginTop:windowHeight(24)
  },
  profileImageWrapper: {

  },
  profileImage: {
    width: windowWidth(102),
    height: windowHeight(102),
    borderRadius:windowWidth(50),
  },
  editIconContainer: {
    width: windowHeight(24),
    height: windowHeight(24),
    backgroundColor: 'white',
    borderRadius: windowHeight(24),
    position: 'absolute',
    alignSelf: 'flex-end',
    flexGrow: 1,
    top: '70%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: windowHeight(17),
    marginBottom: windowHeight(28),
  },
  containerStyle: {

    bottom: 0,
    width: '90%',
  },
  invalidEmail:{
    fontWeight: '400',
    fontFamily: appFonts.medium,
    color: color.lightRed,
    fontSize: fontSizes.FONT16,
    marginLeft: windowHeight(44),
    marginVertical: windowHeight(6),
   

  },


  shadow:{
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.9,
    shadowRadius: 20.0,
    elevation: 6

  },


  textInput: {
    height: windowHeight(50),
    zIndex: 0, // Ensures TextInput stays below the shadow
  },

topShadow:{
    position: 'absolute',
    top: 1,
    left: 7,
    right: 0,
    height: windowHeight(5), // Height of the shadow overlay
    width: windowWidth(298),
    backgroundColor: 'rgba(0, 0, 0, 0.1)', // Adjust shadow color and opacity
    borderTopLeftRadius: windowHeight(55),
    borderTopRightRadius: windowHeight(55),
    zIndex: 0, // Ensures the shadow overlay is on top of the TextInput
    elevation: 0, // Android shadow
  },

});
