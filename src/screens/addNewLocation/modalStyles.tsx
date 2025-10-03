import {StyleSheet} from 'react-native';
import color from '../../themes/appColors';
import {external} from '../../styles/externalStyle';
import {windowHeight} from '../../themes/appConstant';



const modalStyles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
      width: '80%',
      padding: 20,
      backgroundColor: 'white',
      borderRadius: 20,
      borderWidth:2,
      borderColor:color.lightRed,
      alignItems: 'center',
    },
    infoText: {
      fontSize: 16,
      marginBottom: 10,
      color:color.lightRed
    },
    closeButton: {
      marginTop: 20,
      padding: 10,
      backgroundColor: color.lightRed,
      borderRadius: 5,
    },
    closeButtonText: {
      color: 'white',
      fontWeight: 'bold',
    },
  });
  export default modalStyles;