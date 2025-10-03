import { StyleSheet } from "react-native";
import appFonts from "../../themes/appFonts";
import { fontSizes, windowHeight, windowWidth } from "../../themes/appConstant";
import fonts from "../../themes/appFonts";
import color from "../../themes/appColors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    mapSection: {
        flex: 0.7,
    },
    mainView: {
        // position: 'absolute',
        // bottom: 0,
        // width: '100%',
        // // height: windowHeight(360),
        // flexDirection: 'column',
    },
    card1: {

        // marginHorizontal: windowWidth(24),
        width:'100%',
        paddingLeft:windowWidth(24),

    },
    subCard1: {
        alignItems:'center',
        justifyContent: 'flex-start',
    },
    driverImage: {
        height: windowHeight(90),
        width: windowWidth(90),
        resizeMode: 'contain',
        borderRadius:windowHeight(45)
    },
    details: {
        justifyContent:'center',
        alignItems:'center',
        gap:windowHeight(5),
    },
    name: {
        fontFamily: fonts.medium,
        fontSize:windowHeight(20),
        fontWeight:400
    },
    totalReview: {
        color: color.lightGreyText,
        fontFamily: fonts.medium,
        fontSize:windowHeight(12),
    },
    message: {
        height: windowHeight(34),
        width: windowWidth(50),
        backgroundColor: color.lightGray,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center'
    },
    call: {
        height: windowHeight(34),
        width: windowWidth(50),
        backgroundColor: color.lightGray,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    number: {

        fontSize: fontSizes.FONT22,
        fontFamily: fonts.medium
    },
    taxiDetail: {
        justifyContent: 'space-between',

    },
    taxiType: {

        fontFamily: fonts.regular
    },
    share: {

    },
    card2: {
        // height: windowHeight(115),
        // marginHorizontal: windowWidth(12),
        justifyContent:'center',
        alignItems:'center',
    },
    topView: {
        justifyContent: 'space-between',
    },
    fareView: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    total: {
        fontFamily: fonts.medium,
        fontSize: fontSizes.FONT22
    },
    amount: {
        color: color.buttonBg,
        fontFamily: fonts.bold,
        fontSize: fontSizes.FONT20
    },
    btnRetry: {
        backgroundColor: color.buttonBg,

        borderRadius: 10
    },
    retry: {
        color: color.whiteColor,
        fontFamily: fonts.regular
    },
    bgmodal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: color.modelBg
    },
    background: {
        borderRadius: 10,
    },
    title: {
        fontFamily: fonts.medium,
        fontSize: fontSizes.FONT22,
        textAlign: 'center'
    },
    userAlign: {
        alignItems: 'center',

    },
    modalImage: {

        resizeMode: 'contain',
    },
    modalName: {
        fontFamily: fonts.medium,
        fontSize: fontSizes.FONT19
    },
    modalMail: {
        fontSize: fontSizes.FONT15
    },
    lineImage: {
        height: 5,
        width: windowHeight(284),

        resizeMode: 'stretch',
    },
    rate: {
        fontFamily: fonts.medium
    },
    tips: {

        fontFamily: fonts.medium
    },
    border2: {
        borderBottomWidth: 1,

        borderBottomColor: color.primaryGray
    },
    comment: {
        fontFamily: fonts.medium,

    },
    textinput: {
        height: windowHeight(85),
        borderWidth: 1,
        borderColor: color.primaryGray,
        borderRadius: 5,
    },
    payment: {
        fontFamily: fonts.medium,
        marginVertical: windowHeight(8)
    },
    modalPaymentView: {
        borderWidth: 1,
        paddingVertical: windowHeight(8),
        marginBottom: windowHeight(16),
        borderRadius: 5,
        borderColor: color.primaryGray,
        justifyContent: 'space-between',
        paddingHorizontal: windowWidth(10)
    },
    paynow: {
        color: color.whiteColor,
        fontFamily: fonts.regular
    },
    paymentView: {
        marginHorizontal: windowWidth(12),
        marginVertical: windowHeight(6)
    },
    google: {
        height: windowHeight(25),
        width: windowWidth(35),
        resizeMode: 'contain',
        marginHorizontal: windowWidth(8),
        marginVertical: windowHeight(4)
    },
    mailInfo: {
        marginHorizontal: windowWidth(6),
        justifyContent: 'center'
    },
    mail: {
        fontFamily: fonts.regular
    },
    avoid: {
        color: color.regularText,
        fontFamily: fonts.regular,
        fontSize: fontSizes.FONT15
    },
    payBtn: {
        backgroundColor: color.buttonBg,
        alignItems: 'center',
        justifyContent: 'center',
        width: windowWidth(95),
        borderRadius: 8,
        height: windowHeight(35)
    },
    containerReview: {
        // height: windowHeight(44),
        // borderWidth: 1,
        marginTop:windowHeight(20),
        borderColor: color.primaryGray,
        borderRadius: 5,
        justifyContent: 'space-between',
    },
    starIcon: {
  
        alignItems: 'center',
        justifyContent: 'center',
    },
    ratingView: {
        alignItems: 'center',
        marginHorizontal: windowWidth(18),
        justifyContent: 'center',
    },
    borderVertical: {
        borderColor: color.primaryGray,
        borderRightWidth: 1,
        height: windowHeight(16),
    },
    rating: {
        fontFamily: appFonts.medium,
        fontSize: windowHeight(12),
        fontWeight:'400'
    },
    buttonContainer: {

    },
    button: {
        borderRadius: 5,
        flex: 1,
        alignItems: 'center',
        borderWidth: 1,
    },
    buttonText: {
        fontFamily: fonts.medium,
    },
    payImage: {
        height: windowHeight(35),
        width: windowWidth(50),
        resizeMode: 'contain',
    },
    notice: {
        color: color.regularText,
        fontFamily: fonts.regular
    },
    mainContainer:{
        flex:1,
        borderRadius:20,
        backgroundColor: color.darkBlue,
        paddingTop:8
    },
    icon: {
        borderStyle: 'dotted',
        height: windowHeight(80),
        borderLeftWidth: 1,
        marginHorizontal: windowHeight(6),
        borderLeftColor: color.whiteColor,
      },
    iconContainer:{
        flexDirection:'column',
        alignItems:'center',
    },
    iconStylePickUp:{
        width:windowWidth(20),
        height:windowHeight(27),
    },
    iconStyleDropOff:{
        width:windowWidth(26),
        height:windowHeight(24),
    },
    iconDashedLine:{
        borderStyle: 'dotted',
        height: windowHeight(55),
        borderLeftWidth: windowHeight(1.5),
        marginHorizontal: windowHeight(5),
        borderLeftColor: color.lightRed,
    },
    locationText:{
        backgroundColor:color.whiteColor,
        elevation:8,
        width:windowWidth(311),
        height:windowHeight(48),
        borderRadius:windowHeight(50),
        fontSize:windowHeight(20),
        textAlignVertical:'center',
        paddingHorizontal:windowWidth(15),
        color:color.lightRed
        
    }
})
export default styles