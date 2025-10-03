// Syles

import { StyleSheet } from 'react-native';
import { windowHeight, windowWidth } from '../../themes/appConstant';
import color from '../../themes/appColors';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';


const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row', // Align items in a row
    alignItems: 'center', // Vertically center the input and button
    height: windowHeight(50), // Set consistent height
    paddingHorizontal: windowHeight(16),
  },
  container1: {
    top:windowHeight(15),
    width: windowHeight(35),
    height: windowHeight(0),
    backgroundColor: color.whiteColor,
    borderColor: color.primaryGray,
    //left:windowWidth(-4),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: windowHeight(20),
    ...commonStyles.shadowContainer,
  },
  
  bgImage: {
    position:'absolute',
    flex: 1,
    //top:23,
    
    top:windowHeight(310),
    left:windowWidth(145),
    opacity:0.3,
    width: windowWidth(322),
    height: windowHeight(405),
    justifyContent: 'center', // Center content if needed
    alignItems: 'center', // Center content if needed
},

inputContainer: {
    
  marginBottom: windowHeight(25),
  marginTop:windowHeight(0),
paddingBottom: windowHeight(110),
//paddingLeft: windowHeight(-10),
 // width :"20%",
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  flex:4,
// backgroundColor: color.whiteColor,

 //marginRight: 330, // Add space between input and button
// justifyContent:'center',
// flexDirection:"row",
// alignItems:"center",
// backgroundColor: colors.lightGray
},
  inputCatagory: {
    //marginBottom: windowHeight(25),
    marginBottom: windowHeight(0),
    marginTop:windowHeight(0),
    paddingBottom: 5,
    width :windowWidth(335),
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flex:4,
   
},
limitedWidthContainer: {
  width:"50%", // Set your desired width here
},
inputCategory: {
  marginTop: 10, // Add any additional styles for the category input field
},
mapButtonContainer: {
  flex: 1, 
  //backgroundColor: color.darkBlue,
  //width:12,
  //height:53,
  //marginBottom: windowHeight(25),
  justifyContent:"flex-end",
  marginTop: windowHeight(8),
  marginBottom: windowHeight(100),
  left:windowWidth(-20)
  
},
verticalLine: {
  height: windowHeight(40),
  top: windowHeight(2),
  width: 2,
  left:windowWidth(-10),
  marginTop: windowHeight(-95),
  backgroundColor: color.red,
  marginHorizontal: windowHeight(5),
  borderRadius: windowHeight(3),
  borderBottomEndRadius: windowHeight(8),
},
flatList:{
  marginTop: windowHeight(-30),
  width:'100%',
  paddingLeft: windowWidth(16),
  //backgroundColor:'Transparent',
  
},
solidLine:
{ 
    marginLeft: windowWidth(10),
    top:windowHeight(8),
     width: windowWidth(335) 
    },
  
  Icons:{
    //backgroundColor: 'yellow',
   
    width: 50, // Adjust the width as needed
    height: 50,// Adjust the size as needed
      // Add other styles as needed
    
  },
  skipButton: {
    padding: 10,
    borderRadius: 5,
    // Add other styles as needed
  },
  skipButtonText: {
    color: color.blackColor, // Adjust color as needed
    fontSize: 18,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    //top:windowHeight
    backgroundColor: color.lightRed,
  },
  markerContainer:{
 width:windowWidth(3),
 height:windowHeight(2),

  },
  markerImage:{
    width:windowWidth(3),
    height:windowHeight(2),
  },
  markerFixed: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20, // Half the marker width
    marginTop: -40,  // Half the marker height
  },
  upperCard: {
    backgroundColor: color.whiteColor,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    //padding: 20,
    paddingTop: 30,
    //shadowOffset: { width: 20, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5, // Adds a shadow effect on Android
    zIndex: 1,
    borderColor:color.lightRed,
    borderBottomWidth: 3,
    borderLeftWidth:0.1,
    borderRightWidth:0.1,
    borderTopWidth:0.1,
    //shadowColor: '#000',
    
  },
  viewContainer: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.pt_15,
    ...external.mh_20,
  },
  UpperCard:{
    borderBottomColor: color.lightRed ,
    borderColor:color.lightRed,
    borderBottomLeftRadius: 28,         // Adjust the radius as needed
    borderBottomRightRadius: 28,
    position: 'relative',
    backgroundColor:color.whiteColor, 
      
    height: windowHeight(185),
    borderBottomWidth: 4, 
    borderLeftWidth: 0.3,
    borderRightWidth: 0.3,
      
     
    },
    textTitle:{
  fontSize:26,
  left: windowWidth(60),
  top:windowHeight(35),
  color: color.lightRed ,
    },
    textTitleMap:{
      fontSize:26,
      left: windowWidth(60),
      top:windowHeight(-5),
      color: color.lightRed ,
        },
    UpperCardManual:{
      borderBottomColor: color.lightRed ,
      borderColor:color.lightRed,
      borderBottomLeftRadius: 28,         // Adjust the radius as needed
      borderBottomRightRadius: 28,
      position: 'relative',
      backgroundColor:color.whiteColor, 
        
      height: windowHeight(115),
      borderBottomWidth: 4, 
      borderLeftWidth: 0.3,
      borderRightWidth: 0.3,
        
       
      },
    AddNewLocation:{
    color: color.blackColor,
      
    },
    customButton:{
      color:color.whiteColor,

    },
    AddNewLocationButton:{
      position:'absolute',
      paddingHorizontal: windowHeight(0),
      //marginBottom: windowHeight(110),
      marginTop:windowHeight(778),
      //paddingBottom: 1,
      width :windowWidth(250),
      alignSelf: 'center',
      color:color.blackColor
      
      
    },
    recentStreetList: {
      marginTop: 40,
      maxHeight: 100, // Adjust the height as needed
    },
    recentStreetItem: {
      padding: 10,
      borderBottomWidth: 1,
      borderBottomColor: color.whiteColor,
    },
    horizontalLine: {
      height:windowHeight(2),
      width: windowWidth(50),
      backgroundColor: color.red,
      left:windowWidth(-150),
      paddingLeft:windowWidth(-150),
      //marginHorizontal: windowHeight(0),
      borderRadius: windowHeight(3),
      top:windowHeight(33),
      borderBottomEndRadius: windowHeight(8),
    },
    card: {
       flexDirection: 'row',
      backgroundColor: color.Transparent, // White background for the card
      borderRadius: 10, // Rounded corners
      padding: windowHeight(8),
      top: windowHeight(0),
      left:windowWidth(-8), // Padding inside the card
      marginVertical: 5, // Space between cards
      shadowColor: color.lightRed, 
      borderWidth: 0.001,
     // width:windowWidth(3),
      borderTopWidth:0,
      borderBottomWidth:0,
      borderRightWidth: 0,
      borderColor:color.blackColor,
      borderTopColor: color.Transparent,
      borderBottomColor:color.Transparent// Shadow color
      
      // shadowOffset: { width: 10, height: 2 }, // Shadow offset
      // shadowOpacity: 0.1, // Shadow opacity
      // shadowRadius: 4, // Shadow blur radius
      // elevation: 20, // Android shadow
    },
    cardText: {
      fontSize: 16, // Font size of the text inside the card
      color: color.blackColor,
      left:windowWidth(14),
      //width:'100%'
      // Text color
    },
    cardSubText:{
      fontSize: 16, // Font size of the text inside the card
      color: color.lightRed,
       // Text color
    },
    buttonContainer: {
      position: 'absolute',
     // color: color.lightRed,
      bottom: windowHeight(55),
      width: windowWidth(250),
      //right: 40,
      paddingLeft: windowWidth(0),
      borderColor:color.lightRed,
      alignSelf: 'center',
      //justifyContent: 'center',
      
    },
    buttonContainerMap: {
      position: 'absolute',
     // color: color.lightRed,
      bottom: windowHeight(55),
     height: windowHeight(55),
      width: windowWidth(250),
      //right: 40,
      paddingLeft: windowWidth(0),
      borderColor:color.lightRed,
      alignSelf: 'center',
      //justifyContent: 'center',
      
    },
    map:{
      flex: 1,
      marginTop: -20, // Adjust to overlap the map with the upper card
      zIndex: 0,
    },
    LocationStyle:{
      flex: 1 ,
      
      backgroundColor:color.lightRed,
      borderBottomLeftRadius: 18,         // Adjust the radius as needed
      borderBottomRightRadius: 38,
      height:23,
      top:0,
      right: 0,
      bottom: 0,
      paddingBottom: 0,

    },
    mapCatagory:{
      backgroundColor:color.lightRed
    },

    suggestionList: {
      position:'absolute',
      backgroundColor: color.lightGray,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: color.lightRed,
      width:windowWidth(250),
      color:color.lightRed,
      height: windowHeight(160), // Adjust height as needed
    },
  
    // Style for individual suggestion items
    suggestionItem: {
      padding: 10,
      borderBottomWidth: 0,
      borderBottomColor: color.lightRed,
      //color: color.blackColor,
    },
    suggestionItemList: {
      //padding: 10,
      //borderBottomWidth: 0,
      //borderBottomColor: color.lightRed,
      color: color.blackColor,
    },
  
    backgroundImage: {
      position: 'relative',
     // // Adjust height based on your design
      justifyContent: 'center',
      width:'100%', 
      height: 284, 
      paddingTop:0,
      paddingRight:windowWidth(10) // Adjust content positioning as needed
    },
    
    // Style for text in suggestion items
    suggestionText: {
      fontSize: 24,
      color: color.blackColor,
    },
  
    // Optional: Style for the suggestion item on press
    suggestionItemActive: {
      backgroundColor: color.blackColor,
    },
  
    // Optional: Style for active suggestion item text
    suggestionTextActive: {
      color:color.blackColor,
    },
    image: {
      width: 23,
      height: 22,
      marginRight: 0, // Space between the image and text
    },
    images:{
    top:windowHeight(5)
    },
    textContainer: {
      flex: 0, // Take up the remaining space after the image
    },
});

export default styles;
