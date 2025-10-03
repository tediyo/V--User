import { StyleSheet } from "react-native";
import color from "../../themes/appColors";
import { windowHeight, windowWidth } from "../../themes/appConstant";

const styles  = StyleSheet.create({

    modalContainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        
    },
    pressableContainer:{
        backgroundColor:'rgba(0, 0, 0, 0.5)',
        flex:1,
        justifyContent:'center', 
        alignItems:'center'
    },
    mainContainer:{
        backgroundColor:'transparent',

    },
    spinnerStyle:{
        marginTop:windowHeight(23),
        color:color.darkPurple,
        alignItems:'center',
        justifyContent:'center'
      },
    
    loadingMessageText:{
        color:color.whiteColor,
        fontSize:windowWidth(26),
        fontWeight:'500'
    },
    loadingMessageContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center'
    }

})

export {styles}