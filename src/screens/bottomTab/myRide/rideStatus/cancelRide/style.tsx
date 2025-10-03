import { StyleSheet } from "react-native";
import { fontSizes, windowHeight, windowWidth } from "../../../../../themes/appConstant";
import { external } from "../../../../../styles/externalStyle";
import { commonStyles } from "../../../../../styles/commonStyle";
import color from "../../../../../themes/appColors";


export const styles = StyleSheet.create({

    mapContainer: {
        width: '100%',
        height: windowHeight(120),
        borderRadius: 6,
        marginTop: windowHeight(0),
       
      },

      innerContainer:{
        marginHorizontal:windowWidth(10)
      },
      ratingText: {
        ...commonStyles.mediumTextBlack12,
        fontSize: fontSizes.FONT19,
        color: color.lightRed,
        paddingHorizontal:windowHeight(10),
        paddingVertical:windowHeight(10)
      },
      mapOuterContainer:{
        flexDirection:'row',
        justifyContent:'center',
        paddingHorizontal:windowWidth(10)
      },
      mainLocationContainer:{
        flexDirection:'row',
        width:'100%',
        gap:windowWidth(10),
        marginVertical:windowHeight(15),
        paddingHorizontal:windowWidth(15)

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
        width:windowWidth(23),
        height:windowHeight(24),
    },
    iconDashedLine:{
        borderStyle: 'dotted',
        height: windowHeight(47),
        borderLeftWidth: windowHeight(1.5),
        marginHorizontal: windowHeight(5),
        borderLeftColor: color.lightRed,
    },
    locationContainer:{
        flexDirection:'column',
        paddingRight:windowWidth(35),
        flex:1,
        gap:windowHeight(38),
    },
    locationText:{
        borderWidth:windowHeight(0),
        backgroundColor:color.whiteColor,
        borderRadius:windowHeight(10),
        paddingHorizontal:windowWidth(16),
        width:'100%',
        marginRight:windowWidth(49),
        fontSize:fontSizes.FONT20,
        fontWeight:'400',
        color:color.lightRed,
        elevation:8
    },
    dashContainer:{
        flexDirection:'row',
        width:'100%',
        justifyContent:'center',
        paddingRight:windowWidth(15),
        paddingLeft:windowWidth(10)
    },
    dashedLine: {
      height: windowHeight(0.1),
      width:'100%',
      borderWidth: windowHeight(1),
      borderColor: color.blackColor,
      borderStyle: 'dashed',
      marginTop:windowHeight(15),
      
  },
  solidLineContainer:{
    paddingHorizontal:windowWidth(30)
},
solidLine: {
    height: windowHeight(0.1),
    borderWidth: windowHeight(1),
    borderColor: color.darkBlue,
    borderStyle: 'solid',
    marginVertical:windowHeight(20),
    width:'100%'
},


})