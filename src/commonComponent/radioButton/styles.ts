import { StyleSheet } from 'react-native';
import { windowHeight, windowWidth } from '../../themes/appConstant';
const styles = StyleSheet.create({
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioButtonOuter: {
        height: windowHeight(2.8),
        width: windowWidth(5.6),
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioButtonInner: {
        height: windowHeight(1.5),
        width: windowWidth(3),
        borderRadius: 8,
        
    },
    label: {
        marginHorizontal: 7,
        fontSize: 14
    },
});

export default styles;