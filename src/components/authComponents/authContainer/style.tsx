import {StyleSheet} from 'react-native';
import {commonStyles} from '../../../styles/commonStyle';
import {windowHeight, windowWidth} from '../../../themes/appConstant';
import color from '../../../themes/appColors';
import {external} from '../../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    //...commonStyles.shadowContainer,
    backgroundColor: color.whiteColor,
    paddingRight: windowHeight(2),
    paddingLeft: windowHeight(20),
    width: '100%',
    //height: windowHeight(200),
    borderStartStartRadius: windowHeight(16),
    borderStartEndRadius: windowHeight(16),
    borderTopRightRadius: windowHeight(35),
    borderTopLeftRadius: windowHeight(35),
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  backgroundImage2: {
    width: '100%',
    marginTop: windowHeight(-200),
    height: windowHeight(290),
    resizeMode: 'contain',
  },
  backgroundImage3: {
    width: '100%',
    marginTop: windowHeight(-90),
    height: windowHeight(300),
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom:70
  },
  img: {
    height: windowHeight(28),
    width: windowHeight(90),
    ...external.as_center,
    ...external.mt_15,
    resizeMode: 'contain',
  },
  mainContainer: {
    marginTop: windowHeight(0),
    // borderWidth: 8,
    // borderTopColor: color.darkBlue,
    // borderTopLeftRadius: 55,
    // borderTopRightRadius: 55,
    position: 'relative',
    backgroundColor: color.whiteColor,
    marginBottom: 0,
    height: windowHeight(370),
  },
  outerContainer: {
    height: windowHeight(170),
    borderRadius: windowHeight(35),
    paddingTop: windowHeight(5),
    backgroundColor: color.lightRed,
  },
  backgroundImageContainer: {
    top: windowHeight(192),
    width: windowWidth(414),
    height: windowHeight(144),
  },
  // backgroundImageContainer2:{
  //   //top: windowHeight(90),
  //   width:windowWidth(413),
  //   //height:windowHeight(185),
  //   paddingLeft:windowWidth(-3)

  // }
});

export default styles;
