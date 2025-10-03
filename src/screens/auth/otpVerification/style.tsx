import {StyleSheet} from 'react-native';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import {commonStyles} from '../../../styles/commonStyle';
import {external} from '../../../styles/externalStyle';

const style = StyleSheet.create({
  otpTextInput: {
    backgroundColor: 'transparent',
    // borderColor: color.darkGrey,
    // borderWidth: 0.8,
    // borderRadius: 8,
    width: windowWidth(52),
    height: windowHeight(62),
    borderBottomWidth: 0.5,
    color: color.blackColor,
    fontSize: fontSizes.FONT21,
    // marginTop: windowHeight(20),
    // shadowColor: color.blackColor,
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 6,

    ...external.ti_center,
  },
  container: {
    width: windowHeight(20),
    height: windowHeight(20),
    backgroundColor: color.primaryGray,
    borderColor: color.primaryGray,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: windowHeight(10),
    //...commonStyles.shadowContainer,
  },
  title: {
    fontSize: fontSizes.FONT24,
    color: '#212C62',
    textAlign: 'left',
    // marginVertical: 0,
  },
  subtitle: {
    fontSize: 16,
    color: '#848BB0',
    textAlign: 'left',
  },
  BtnAndInputcontainer: {
    flex: 1,
    // justifyContent: 'center',
    padding: 16,
  },
  horizontalContainer: {
    // flexDirection: 'column', // Arrange children horizontally
    alignItems: 'center', // Align vertically centered
    height:60,
    marginTop:30
  },
  
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    // paddingBottom:50
  },

  otpAndTimer:{
    flexDirection:'columns',
    flex: 1,
    alignItems: 'center',
  },
  wrapper: {
    height:250,
    width: '100%',           
  },
  
});

export default style;
