import { StyleSheet } from "react-native";
import { fontSizes, windowHeight, windowWidth } from "../../themes/appConstant";
import color from "../../themes/appColors";
import fonts from "../../themes/appFonts";

const styles = StyleSheet.create({

    modal:{
        height:'100%',
        width:'100%',

    },
    mainContainer:{
        flex:1,
    },
    outerContainer:{
        marginTop:windowHeight(150),
        flex:1,
        backgroundColor:color.whiteColor,
        borderTopLeftRadius:windowHeight(35),
        borderTopRightRadius:windowHeight(35),
        borderWidth:windowHeight(1),
        borderColor:color.blackColor, 
        paddingTop:windowHeight(50),
        paddingHorizontal:windowWidth(20),
        position:'relative'
    },
    titleText:{
        fontSize:fontSizes.FONT25,
        color:color.lightRed,
        fontWeight:'500',
        marginVertical:windowHeight(10),
        fontFamily: fonts.regular
    },
    textInputStyle:{
        backgroundColor:color.textInputColor,
        borderRadius:windowHeight(50),
        paddingHorizontal:windowWidth(15),
        color:color.lightRed,
        fontFamily: fonts.regular,
        
    },
    saveText:{
        fontSize:fontSizes.FONT24,
        color:color.whiteColor,
        fontFamily: fonts.regular,
        
    },
    buttonContainer:{
        width:'100%',
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        position:'absolute',
        alignSelf:'center',
        bottom:windowHeight(70),
        gap:windowWidth(10),
        paddingHorizontal:windowWidth(30),

    },
    buttonInnerContainer:{
        backgroundColor:color.lightRed,
        flexGrow:1,
        borderRadius:windowHeight(50),
        paddingVertical:windowHeight(5),
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center'
    },
    mapPickerContainer:{
        position:'absolute',
        top:windowHeight(2),
        right:windowWidth(5)
      },
    cancelContainer:{
    flexDirection:"row",
    alignItems:'center',
    gap:windowWidth(10),
    elevation:8,
    backgroundColor:color.lightRed,
    height:windowHeight(48),
    width:windowWidth(61),
    justifyContent:'center',
    borderRadius:windowHeight(50),
    },

})

export {styles}