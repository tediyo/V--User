import { StyleSheet } from "react-native";
import color from "../../../../themes/appColors";
import { fontSizes, windowHeight, windowWidth } from "../../../../themes/appConstant";

const styles = StyleSheet.create({

    iconMapContainer: {
        height: windowHeight(80),
        marginHorizontal: windowWidth(18),
    },
    target: {
        height: windowHeight(35),
        width: windowWidth(50),
        backgroundColor: color.whiteColor,
        marginVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
    },
    shield: {
        height: windowHeight(35),
        width: windowWidth(50),
        backgroundColor: color.whiteColor,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5
    },
})

export default styles