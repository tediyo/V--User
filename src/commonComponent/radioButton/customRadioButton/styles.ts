import { StyleSheet } from 'react-native';
import color from '../../../themes/appColors';
import { windowHeight, windowWidth } from '../../../themes/appConstant';

const styles = StyleSheet.create({
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioButtonOuter: {
        height: windowHeight(17),
        width: windowWidth(24),
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioButtonInner: {
        height: windowHeight(8),
        width: windowWidth(12),
        borderRadius: 8,
        backgroundColor: color.buttonBg
    },
    label: {
        marginHorizontal: 7,
        fontSize: 14
    },
});

export default styles;