import { StyleSheet } from "react-native";
import color from "../../../../themes/appColors";
import { windowHeight, windowWidth } from "../../../../themes/appConstant";
import fonts from "../../../../themes/appFonts";

const styles = StyleSheet.create({
    addressView: {
        justifyContent: 'space-between',
        marginHorizontal: windowWidth(6),
        marginVertical: windowHeight(9)
    },
    city: {
        fontFamily: fonts.regular
    },
    addressDetail: {
        marginHorizontal: windowWidth(6)
    },
    changeView: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    change: {
        color: color.buttonBg,
        textDecorationLine: "underline"
    },

})
export default styles