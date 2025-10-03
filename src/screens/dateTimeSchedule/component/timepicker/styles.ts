import { StyleSheet } from 'react-native';
import color from '../../../../themes/appColors';
import { windowHeight, windowWidth, fontSizes } from '../../../../themes/appConstant';
import fonts from '../../../../themes/appFonts';

export const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        paddingHorizontal: windowHeight(2),
        alignItems: 'center',
        paddingBottom: windowHeight(2),
    },
    rowContainer: {
        flexDirection: 'row',
        borderColor: color.border,
        borderWidth: 1.4,
        alignItems: 'center',
        paddingVertical: windowWidth(8),
        borderRadius: windowWidth(5),
        justifyContent: 'space-between',
        width: windowWidth(80),
        paddingHorizontal: windowWidth(14.5),
        backgroundColor: color.whiteColor,
    },
    textStyle: {
        color: color.primaryText,
        fontFamily: fonts.regular,
        fontSize: fontSizes.FONT15,
        right: windowWidth(2),
    },
    dropdown: {
        padding: 2,

        left: 5,
    },
});
