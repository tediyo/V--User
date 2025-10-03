import { StyleSheet } from 'react-native';
import { external } from '../../../../../../styles/externalStyle';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { windowHeight, windowWidth } from '../../../../../../themes/appConstant';
import color from '../../../../../../themes/appColors';

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize:windowHeight(20),
    paddingLeft:windowWidth(13),
    fontWeight:400,
    marginBottom:windowHeight(13),

  },
  itemContainer: {
    alignItems: 'center',
    width: windowHeight(35),
    height: windowHeight(35),
    borderRadius: windowHeight(35),
    backgroundColor: color.lightGray,
    justifyContent: 'center',
  },
  lineHeight: {
    marginVertical: windowHeight(20)
  },
  titleText: {
    fontSize:windowHeight(20),
    color: color.lightRed,
    paddingHorizontal:windowWidth(14),
    fontWeight:400
  },
  container: {

    backgroundColor: color.whiteColor,
    borderRadius: windowHeight(20),
    paddingHorizontal: windowWidth(15),
    marginTop: windowHeight(9),
    paddingVertical: windowHeight(27),
  },
  alertManu: {
   
    // borderColor: color.lightGray,
    marginBottom:windowHeight(77),
    borderRadius: windowHeight(20),
    paddingVertical:windowHeight(21),
  },
  alertTitle: {
    color: color.blackColor,
    marginLeft:windowWidth(13),
    marginVertical: windowHeight(9),
    fontSize:windowHeight(20),
    fontWeight:'400',
  },
  listView: {
    alignItems: 'center',
    paddingHorizontal: windowWidth(15)

  },
  icon: {
    height: windowHeight(35),
    width: windowWidth(50),
    backgroundColor: color.iconRed,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  listTitle: {
    color: color.lightRed, 
    fontSize:windowHeight(20),
    paddingHorizontal:windowWidth(14)
  },
});
export { styles };
