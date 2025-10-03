import { View, Text ,ScrollView, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import Header from '../../../../commonComponent/header'
import { external } from '../../../../styles/externalStyle'
import { useRoute } from '@react-navigation/native'
import { styles } from '../rideStatus/cancelRide/style'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import LineContainer from '../../../../commonComponent/lineContainer'
import LocationDetails from '../../../../commonComponent/locationDetails'
import CancellationDetails from '../cancelRide/cancellationDetails'
import { useValues } from '../../../../../App' 
import color from '../../../../themes/appColors'
import Images from '../../../../utils/images'
import { windowHeight, windowWidth } from '../../../../themes/appConstant'


const CancelRideNoDriverScreen:React.FC = ()=> {

const route:any = useRoute().params;
const rideDetail:any = route.rideDetail
const {t} = useValues()
  return (
    <Header 
        value="Canceled Ride"
        container={
          <View style={{backgroundColor:color.whiteColor,borderWidth:windowHeight(1),borderColor:color.blackColor,borderRadius:windowHeight(35),height:'100%',}}>
          <View style={[styles.innerContainer,{backgroundColor:color.whiteColor,borderRadius:windowHeight(35)}]}>
            <View>
              {/* Cancel text goes here */}
              <View style={{flexDirection:'row-reverse', alignItems:'center',justifyContent:'space-between' ,marginVertical:windowHeight(15),paddingHorizontal:windowWidth(10), width:'100%'}}>
                  <Text style={[styles.ratingText]}>{t('myRide.cancel')}</Text>
                  <Text style={{paddingHorizontal:10,color:color.lightRed}}>{rideDetail?.tripInfo.pickUpTime}</Text>
              </View>
              <View style={[styles.mapOuterContainer]}>
                <MapView
                mapType='standard'
                provider={PROVIDER_GOOGLE}
                style={{width:'100%',height:windowHeight(350)}}
                initialRegion={{
                  latitude: 8.9778,
                  longitude: 38.7993,
                  latitudeDelta:1.1,
                  longitudeDelta: 1.2,
                }}
                scrollEnabled={true}
                zoomEnabled={true}
                rotateEnabled={false}
                pitchEnabled={true} 
              >
                <Marker title={"Start"} coordinate={{latitude:rideDetail?.tripInfo.pickUpLocation.latitude,longitude:rideDetail?.tripInfo.pickUpLocation.longitude}}/>
                <Marker title={"End"} coordinate={{latitude: rideDetail?.tripInfo.dropOffLocation.latitude,longitude:rideDetail?.tripInfo.dropOffLocation.longitude}}/>

                </MapView>
              </View>
              
          </View>
          <View style={[styles.dashContainer,{marginTop:windowHeight(25)}]}>
            <View style={[styles.dashedLine]}/>
        </View>


          <View style={[styles.mainLocationContainer]}>
            <View style={[styles.iconContainer]}>
                <Image source={Images.pickUpLocationIcon} style={[styles.iconStylePickUp]}/>
                <View style={[styles.iconDashedLine]}/>
                <Image source={Images.dropOffLocationIcon} style={[styles.iconStyleDropOff]}/>
            </View>
            <View style={[styles.locationContainer]}>
                <Text style={[styles.locationText]}>{rideDetail?.tripInfo.pickUpLocationName}</Text>
                <Text style={[styles.locationText]}>{rideDetail?.tripInfo.dropOffLocationName}</Text>
            </View>



        </View>
        <View style={[styles.dashContainer,{marginTop:windowHeight(0)}]}>
            <View style={[styles.dashedLine]}/>
        </View>



        <View style={{
              flexDirection:'column',
              alignItems:'flex-start',
              gap:windowHeight(15),
              paddingLeft:windowWidth(35),
              paddingBottom:windowHeight(15),
              marginTop:windowHeight(10)
        }}>
                        
                        <Text style={{
                                  color:color.lightRed,
                                  fontSize:windowHeight(24),
                                  fontWeight:'600'

                        }}>Cancellation Reason</Text>
                        <Text style={{
                                  color:color.lightRed,
                                  fontSize:windowHeight(20),
                                  fontWeight:'400'
                        }}>{rideDetail?.cancelReason}</Text>
              </View>
        </View>
        </View>
        }
    />
  )
}

export default CancelRideNoDriverScreen