import { View, Text, Image, TouchableOpacity, Modal, TextInput } from 'react-native'
import React, { useState,useEffect } from 'react'
import MapView from '../../commonComponent/MapView/index'
import styles from './styles'
import Images from '../../utils/images/index'
import { Gps, PickLocation, StarEmpty, StarFill } from '../../utils/icons/index'
import SolidLine from '../../commonComponent/solidLine/index'
import color from '../../themes/appColors'
import Button from '../../commonComponent/button'
import { useValues } from '../../../App'
import MapIcon from '../rideActive/component/mapIcon'
import DriverData from './component/driverData'
import TotalFare from './component/totalFare'
import Header from '../../commonComponent/header'
import LocationDetails from '../../commonComponent/locationDetails'
import { PaymentData } from '../../data/paymentData'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native'
import { windowHeight, windowWidth } from '../../themes/appConstant'
import { external } from '../../styles/externalStyle'
import DropDownPicker from 'react-native-dropdown-picker'


type PaymentProps = NativeStackNavigationProp<RootStackParamList>;

const Payment = () => {

    const {navigate} = useNavigation<PaymentProps>();
    const [modalVisible, setModalVisible] = useState<any>(false);
    const [rating, setRating] = useState<number>(0);
    const { linearColorStyle, bgContainer, bgFullStyle, textColorStyle, textRTLStyle, viewRTLStyle, t, currPrice, currSymbol } = useValues();
    const [value, setValue] = useState('Cash');
    const [open, setOpen] = useState(false)
    const [items, setItems] = useState([ 
        {label: 'Cash', value: 'Cash'}, 
        {label: 'QR Scan', value: 'QR Scan'}, 
        {label: 'Wallet', value: 'Wallet'}, 
      ]);
   
    const mockData = {
        tripId:"100020",
        driverInfo:{
            driverName: "Marley Higgens",
            driverRating: "4.8",
            driverPhoto: Images.profileUser,
            totalRatings:"145"
        },
        tripInfo:{
            pickUpLocationName:"Bole International Airport",
            dropOffLocationName:"Meskel Squre",
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`),
            totalDistance:24
        },
        billInfo:{
            rideFare: "480",
            couponSaving:'23',
            totalAccessFee: '10',
            paymentMethod:'cash'
        },
    }
   
   
    const [paymentData,setPaymentData] = useState<any>(mockData);


    // useEffect(()=>{

    //     // Fetch payment data from the database and set paymentData state

    

    // },[paymentData])


    const handleStarPress = (selectedRating: number) => {
        setRating(selectedRating);
    };


  
    const handleDoneButton = async()=>{

        if(rating>0){
            // send the rating to the database and redirect the user to home page

            navigate('Drawer')
        }else{
            navigate('Drawer')
        }


    } 


    const tipValues = [currSymbol + currPrice * 5, currSymbol + currPrice * 10, currSymbol + currPrice * 55, t('payment.custom')];

    const [selectedValue, setSelectedValue] = useState(null);

    return (
        <View style={[styles.container]}>
            <Header value={"Payment"} backgroundColor={color.whiteColor} 
            
            container={
                <View style={
                    {
                    backgroundColor:color.blackColor,
                    borderRadius:windowHeight(20),
    
                    shadowColor: "#000",
                    shadowOffset: { width: 10, height: 0 }, 
                    shadowOpacity: 0.3, 
                    shadowRadius: 20, 
                    elevation: 20, 
                    paddingTop:windowHeight(3)
                    
                    }}>

                    <View style={
                        {
                            borderRadius:windowHeight(20),
                            backgroundColor:color.whiteColor,
                            height:'100%',
                            marginTop:windowHeight(0),
                            position:'relative'
                            

                        }
                    } >
                        <View style={{position:'absolute',width:'100%', height:'100%'}}>
                            <Image source={Images.paymentBackgroundImage} style={{width:windowWidth(220), height:windowHeight(310),top:windowHeight(10) ,opacity:0.2,left:windowWidth(220)}}/>
                        </View>
                        <View style={{flexDirection:'row',width:"100%",marginTop:windowHeight(35),justifyContent:'flex-start'}}>
                            
                            <DriverData driverDetail={paymentData.driverInfo}/>
                            
                        </View>
                    
                    <View style={[styles.card2, { width:"100%" }]}>

                        <View style={{width:"100%", flexDirection:"column",justifyContent:'space-between',alignItems:"center",marginTop:windowHeight(15)}}>
                            <Text style={{color:color.lightRed,fontSize:windowHeight(24)}}>Total</Text>
                            <Text style={{color:color.lightRed,fontSize:windowHeight(40)}}>{`ETB ${400}`}</Text>
                        </View>
                         {/* <SolidLine color={color.darkBlue} marginVertical={15}/> */}


                         <View style={[styles.containerReview, { flexDirection: viewRTLStyle }]}>
                                        {[1, 2, 3, 4, 5].map((index) => (
                                            <TouchableOpacity activeOpacity={0.7} key={index} onPress={() => handleStarPress(index)} style={styles.starIcon}>
                                                {index <= rating ? <Image source={Images.ratingStar} style={{width:windowWidth(40),height:windowHeight(40)}}/> : <Image source={Images.ratingStarEmptyGolden} style={{width:windowWidth(40),height:windowHeight(40)}}/>}
                                            </TouchableOpacity>
                                        ))}

                                        {/* <View style={[styles.ratingView, { flexDirection: viewRTLStyle }]}>
                                            <View style={styles.borderVertical} />
                                            <Text style={[styles.rating, { color: textColorStyle }]}>{rating}/5</Text>
                                        </View> */}
                        </View>




                         <View style={{width:"100%", flexDirection:"row",justifyContent:'space-between',alignItems:"center", marginTop:windowHeight(32) ,paddingHorizontal:windowWidth(33)}}>
                            <Text style={{color:color.lightGreyText,fontSize:windowHeight(16)}}>Kilometer</Text>
                            <Text style={{color:color.lightRed,fontSize:windowHeight(16)}}>34 Km</Text>
                        </View>
                        <SolidLine color={color.lightRed} marginVertical={windowHeight(20)} width={windowWidth(328)}/>
                        <View style={{width:"100%", flexDirection:"row",justifyContent:'space-between',alignItems:"center",paddingHorizontal:windowWidth(33)}}>
                            <Text style={{color:color.lightGreyText,fontSize:windowHeight(16)}}>Time</Text>
                
                                <View style={{flexDirection:'column',justifyContent: 'center', alignItems:'flex-end'}}>
                                    <Text style={{color:color.lightRed,fontSize:windowHeight(16)}}>DD/MM/YY</Text>
                                    <Text style={{color:color.lightRed,fontSize:windowHeight(16)}}>12:23:45</Text>
                                </View>
                            
                        </View>
                        <SolidLine color={color.lightRed} marginVertical={windowHeight(15)} width={windowWidth(328)}/>
                        
                        <View style={{flexDirection:'row', alignItems:'center', gap:windowWidth(20), marginTop:windowHeight(20)}}>
                            <View style={[styles.iconContainer]}>
                                <Image source={Images.pickUpLocationIcon} style={[styles.iconStylePickUp]}/>
                                <View style={[styles.iconDashedLine]}/>
                                <Image source={Images.dropOffLocationIcon} style={[styles.iconStyleDropOff]}/>
                            </View>

                            <View style={{flexDirection:'column', gap:windowHeight(26)}}>
                                    <Text style={[styles.locationText]}>Meskel square, Addis Ababa</Text>
                                    <Text style={[styles.locationText]}>Bole international Airport</Text>

                            </View>


                        </View>
                        {/* <LocationDetails pickUpLocationName={"Meskel square, Addis Ababa"} dropOffLocationName={"Bole international Airport"}/> */}
                        
                        {/* <View style={{flexDirection:'row',justifyContent:'flex-end',alignItems:'center',width:'100%', marginTop:windowHeight(16)}}>
                            <View style={{flexDirection:'row',justifyContent: 'center',alignItems:'center',gap:windowWidth(10),paddingRight:windowWidth(31)}}>
                                <Text style={{color:color.blackColor,fontSize:windowHeight(20),}}>Method</Text>
                                <View>
                                <View style={{width:windowWidth(99),height:windowHeight(45),borderRadius:windowHeight(5), borderWidth:1,borderColor:color.blackColor,backgroundColor:color.whiteColor,padding:3,justifyContent:'center',alignItems:'center'}}>
                                    <Text style={{color:color.lightRed,fontSize:windowHeight(24)}}>cash</Text>
                                </View>
                            </View>
                            </View>
                        </View> */}
                        
                        <View style={{width:'100%',flexDirection:'row',justifyContent:'center',alignItems:'center',marginTop:windowHeight(31)}}>
                            <TouchableOpacity style={{backgroundColor:color.lightRed,flexDirection:"row",justifyContent:'center',alignItems:'center',borderRadius:windowHeight(50) ,width:windowWidth(165),height:windowHeight(48)}} onPress={()=>{handleDoneButton()}}>
                                <Text style={{color:color.whiteColor,fontSize:windowHeight(24)}}>Done</Text>
                            </TouchableOpacity>   

                            <View style={{}}>
                                <DropDownPicker 
                                    open={open} 
                                    value={value} 
                                    items={items} 
                                    setOpen={setOpen} 
                                    setValue={setValue} 
                                    setItems={setItems} 
                                    style={{ 
                                        width: windowWidth(130), 
                                        marginLeft: windowWidth(5), 
                                        backgroundColor: color.lightRed, 
                                        borderColor: color.whiteColor, 
 
                                        elevation:8,
                                        height:windowHeight(48)
                                
                                    }} 
                                    dropDownContainerStyle={{ 
                                        backgroundColor: color.lightRed,
                                        borderColor: color.whiteColor, 
                                        width: windowWidth(200), 
                                        marginLeft: windowWidth(5), 
                                    }} 
                                    textStyle={{ 
                                        color: color.whiteColor, 
                                        fontSize:windowHeight(19), 
                     
                                    }} 
                                 />
                            </View>







                       </View>







                    </View>
                    </View>

                </View>
                



            }/>

        </View>
    )
}
export default Payment