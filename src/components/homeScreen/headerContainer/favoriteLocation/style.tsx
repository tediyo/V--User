import {StyleSheet} from 'react-native';
import {external} from '../../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import color from '../../../../themes/appColors';
import fonts from '../../../../themes/appFonts';

const styles = StyleSheet.create({
  container: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.js_center,
    borderWidth: 1,
    marginRight: windowWidth(8),
    borderRadius: 5,
    borderColor: color.red,
    width: windowWidth(150),
    marginLeft: windowWidth(11),
    height: windowHeight(40),
    textAlign: 'center',
  },

  container2: {
    height: 50,
    ...external.fd_column,
    ...external.as_center,
    position: 'absolute',
    top: windowHeight(60),
    backgroundColor: color.whiteColor,
    width: windowWidth(330),
    borderRadius: windowHeight(8),
    zIndex: 100,
  },
  textInput: {
    flex: 1,
    width: windowWidth(400),
    paddingLeft: 20,
    zIndex: 100,
  },
  button: {
    backgroundColor: color.red,
    paddingVertical: 15,
    paddingHorizontal: 25,
    marginVertical: 10,
    borderRadius: 8,
    elevation: 5,
    width: 120,
    alignItems: 'center',
  },
  buttonText: {
    color: color.whiteColor,
    fontSize: fontSizes.FONT16,
    fontWeight: '400',
    lineHeight: windowHeight(22),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: color.whiteColor,
  },
  map: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    marginVertical: 10,
  },
  confirmButtonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  autocompleteInput: {
    backgroundColor: color.whiteColor,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.lightGray,
    marginVertical: 10,
    marginHorizontal: 20,
    fontSize: 16,
  },
  autocompleteListView: {
    position: 'absolute',
    top: 60,
    zIndex: 1000,
    width: 250,
    alignSelf: 'center',
  },
  containerE: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: color.blackColor,
  },
  locationItem: {
    marginTop: 50,
    marginBottom: -10,
    margin: 20,
    backgroundColor: color.red,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 7,
  },

  container22: {
    padding: 20,
  },
});
export {styles};
