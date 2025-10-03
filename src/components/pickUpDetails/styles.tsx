import {StyleSheet} from 'react-native';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import color from '../../themes/appColors';

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: color.blackColor,
    borderRadius: windowHeight(5),
    flexDirection: 'row',
    paddingHorizontal: windowHeight(8),
  },
  icon: {
    borderStyle: 'dotted',
    height: windowHeight(28),
    borderLeftWidth: 1,
    marginHorizontal: windowHeight(8),
    borderLeftColor: color.whiteColor,
  },
  icon2: {
    borderStyle: 'dotted',
    height: windowHeight(25),
    borderLeftWidth: 1,
    marginHorizontal: windowHeight(8),
    borderLeftColor: color.whiteColor,
  },
  stop: {
    height: windowHeight(17),
    width: windowWidth(25),
    backgroundColor: color.whiteColor,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultItem: {
    width: windowWidth(800),
    height: windowHeight(50),
    justifyContent: 'center',

    borderBottomColor: '#ccc',
    borderBottomWidth: 1.5,
    paddingLeft: 15,
  },
  inputContainer: {
    position: 'relative',
    width: '10%',
  },
  textInput: {
    width: windowWidth(500),
    height: windowHeight(50),
    borderRadius: 8,
    borderColor: color.buttonBg,
    borderWidth: 1.5,
    paddingLeft: 15,
  },
  searchResultsContainer: {
    position: 'absolute',
    top: windowHeight(0),
    width: windowWidth(320),
    backgroundColor: color.whiteColor,
    zIndex: 10,
  },
  destinationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addIcon: {
    marginLeft: windowHeight(-25),
    marginRight: windowWidth(10),
  },
});

export {styles};
