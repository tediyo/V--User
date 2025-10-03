import { StyleSheet } from "react-native";
import fonts from "../../themes/appFonts";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    dropdownRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dropdownWrapper: {
        marginHorizontal: 5,
    },
    dropdownContainer: {
        height: 40,
        width: 150,
    },
    dropdown: {
        borderColor: '#E9E9E9',
        height: 50,
    },
    dropDownText: {
        color: '#1F1F1F',
        fontFamily: fonts.medium

    },
    subContainer: {
        alignSelf: 'flex-start'
    },
    title: {
        color: '#1F1F1F',
        fontFamily: fonts.medium,
        textAlign: 'left',
        marginTop: 20,
        marginHorizontal: 5
    },
    selectDate: {
        color: '#199675',
        fontFamily: fonts.medium,
        textAlign: 'left',
        marginTop: 10,
        marginBottom: 10,
        marginHorizontal: 5,
        fontSize: 20,
    },
    calander: {
        flex: 1,
        width: '90%',
    },
    dateView: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    dateText: {
        textAlign: 'center',
        fontWeight: "bold"
    },
    timeContainer: {
        flexDirection: 'row',
        height: 50,
        marginTop: 15,
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E9E9E9',
        borderRadius: 8
    },
    arrowView: {
        width: 80,
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: 10,
        alignItems: 'center'
    },
    line: {
        height: 50,
        borderRightWidth: 1,
        borderRightColor: '#E9E9E9'
    },
    time: {
        color: '#199675',
        fontFamily: fonts.medium
    },
    day: {
        color: 'black',
        fontFamily: fonts.medium
    },
    buttonView: {
        marginVertical: 20,
    }
});


export default styles