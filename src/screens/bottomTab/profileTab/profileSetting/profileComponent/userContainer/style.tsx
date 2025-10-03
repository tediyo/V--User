import { StyleSheet } from 'react-native';
import color from '../../../../../../themes/appColors';
import { commonStyles } from '../../../../../../styles/commonStyle';
import { external } from '../../../../../../styles/externalStyle';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../../themes/appConstant';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: color.whiteColor,
   
  },
  userRow: {
    ...external.fd_row,
    ...external.ai_center,
  },
  userImage: {
    width: windowWidth(110),
    height: windowHeight(110),
    borderRadius:windowHeight(100),
    resizeMode: "cover"
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...commonStyles.mediumTextBlack,
  },
  userEmail: {
    ...commonStyles.regularText,
    ...external.mt_3,
  },
  walletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width:'100%',
    marginTop:windowHeight(17)

  },
  walletText: {
    ...commonStyles.regularText,
    color: color.whiteColor,
  },
  walletBalance: {
    fontSize:windowHeight(20),
    color:color.whiteColor,
    fontWeight:'400'
  },
  walletBalanceValue:{
    fontSize:windowHeight(20),
    color:color.whiteColor,
    fontWeight:'700' 
  },
  priceContainer: {
    ...commonStyles.mediumTextBlack,
    color: color.whiteColor,
    fontSize: fontSizes.FONT20,
  },
  nameContainer:{
    width:'100%',
    flexDirection:'column',
    justifyContent:'center',
    alignItems:'center', 
    marginTop:windowHeight(17),
  },
  nameStyle:{
    fontSize:windowHeight(24),
    fontWeight:'700',
    color: color.blackColor
  },
  emailContainer:{
    fontSize:windowHeight(15),
    fontWeight:'600',
    color:color.blackColor

  },
  innerWalletContainer:{
    width:windowWidth(338),
    borderRadius:windowHeight(10),
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    paddingHorizontal:windowWidth(12),
    backgroundColor:color.lightRed,
    paddingVertical:windowHeight(20)

  }
});
