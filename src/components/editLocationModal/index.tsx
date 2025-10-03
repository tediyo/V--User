import {FlatList, Image, Modal, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { styles } from './style'
import { EditLocationModalProps } from './type'
import { windowHeight, windowWidth } from '../../themes/appConstant'
import color from '../../themes/appColors'
import Images from '../../utils/images'
import AlertModal from '../alertModal'
import Button from '../../commonComponent/button'
import { external } from '../../styles/externalStyle'
import MapView from 'react-native-maps'
import { useValues } from '../../../App'
import darkMapStyle from '../../screens/darkMapStyle'
import lightMapStyle from '../../screens/darkMapStyle/ligthMapStyle'
import axios from 'axios'
import { PickLocation } from '../../utils/icons'
import { getData, storeData } from '../../utils/asyncStorage'
import { useGoogleApiKey } from '../../utils/GoogleApiKeyContext'




const EditLocationModal:React.FC<EditLocationModalProps> = ({showModal,onPressCancel,locationAddressProp,locationNameProp}) => {

    const [locationAddress,setLocationAddress] = useState<any>(locationAddressProp)
    const [locationName,setLocationName] = useState<any>(locationNameProp)
    const [locationAddComp,setLocationAddComp] = useState<any>(locationAddressProp)//used for comparision
    const [locationNameComp,setLocationNameComp] = useState<any>(locationNameProp) // used for comparision
    const [mapSelection,setMapSelection] = useState<any>()
    const [alreadyExistAlert,setAlreadyExistAlert] = useState(false)
    const [savedLocationAlert, setSavedLocationAlert] = useState(false)
    const [showAlert,setShowAlert] =  useState(false)
    const [showMap,setShowMap] = useState(false)
    const [suggestion,setSuggestion] = useState([])
    const [dropDownVisible,setDropDownVisible] = useState(false)
    const {googleApiKey} = useGoogleApiKey()
    const {isDark} = useValues()
    const mapCustomStyle = isDark? darkMapStyle:lightMapStyle
    useEffect(()=>{
      setLocationAddress(locationAddressProp)
      setLocationName(locationNameProp)
      setLocationAddComp(locationAddressProp)
      setLocationNameComp(locationNameProp)
    },[locationAddressProp])

    const reverseGeocode = async (latitude: number, longitude: number) => {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleApiKey}`;
    
      const response = await fetch(url);
      const data = await response.json();
    
      if (data.results && data.results.length > 0) {
        return data.results[0].formatted_address;
      }
    
      return `Lat: ${latitude}, Lon: ${longitude}`;
    };
  

    const handleMapSelect = async()=>{
        try{ 
         const response = await reverseGeocode(mapSelection.latitude,mapSelection.longitude)
         setLocationAddress(response)
         setMapSelection(null)
         setShowMap(false)
       }catch(error){

       }
     
     }
     const fetchPlaces = async (input: any) => {
      setLocationAddress(input)
      if (input.length < 3 || locationAddress.length<3) {
        setSuggestion([]);
        setDropDownVisible(false)
        return;
      }
    
      try {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/place/autocomplete/json`,
          {
            params: {
              input,
              key: googleApiKey,
              location: '9.03,38.74', // Optional: center around a specific location
              radius: 20000, // Optional: define the search radius
            },
          },
        );
        setSuggestion(response.data.predictions);
        setDropDownVisible(true);
      } catch (error) {
        console.error('Error fetching locations: ', error);
      }
    };
    
    const handlePlaceSelectDropDown = (item:any)=>{
      setLocationAddress(item.description)
      setSuggestion([])
      setDropDownVisible(false)
    }

  
    const validateInputs = (address:string,name:string)=>{

      if((locationAddress=="" || locationAddress==undefined) && (locationName=="" || locationName==undefined)){
          return true
      }else{
        return false
      }

    }

    const handleEdit = async()=>{


        try {
          if(validateInputs(locationAddress,locationName)){
            setShowAlert(true)
            return
          }

          if(locationName==locationNameComp && locationAddress==locationAddComp){
            setAlreadyExistAlert(true)
            return
          }
          else{
            const savedLocationsAsync:any = await getData("savedLocations");
            const savedLocations = JSON.parse(savedLocationsAsync);
            const newLocations = []
            for(let i=0;i<savedLocations.length;i++){
              if(savedLocations[i].locationAddress==locationAddComp && savedLocations[i].locationName==locationNameComp){
               const editedLocation = {locationAddress:locationAddress,locationName:locationName}
               newLocations.push(editedLocation)
               continue 
              }
              newLocations.push(savedLocations[i])
            }

            await storeData("savedLocations",JSON.stringify(newLocations))
            setSavedLocationAlert(true)
            
          }

        } catch (error) {
          console.error("Error editing location: ",error)
        }


    }

    const handleChangeLocationAddress = async(input:any)=>{
      await fetchPlaces(input)
    }
    



  return (
    <Modal visible={showModal} style={[styles.modal]} animationType="slide">
        <Pressable style={[styles.mainContainer]} onPress={onPressCancel}>
            <View style={[styles.outerContainer]}>
            <Text style={[styles.titleText]}>Location</Text>

            <View style={{position:'relative'}}>

                <TextInput
                    placeholder='Add Location'
                    style={[styles.textInputStyle,{paddingRight:windowWidth(60)}]}
                    placeholderTextColor={color.blackColor}
                    onChangeText={(input)=>{handleChangeLocationAddress(input)}}
                    value={locationAddress}
                    textAlign="left" 
                />
                <TouchableOpacity
                  style={[styles.mapPickerContainer]}
                  onPress={()=>{setShowMap(true)}}>
                  <Image
                    source={Images.mapPicker}
                    style={{width: 40, height: 40}}
                  />
                </TouchableOpacity>
                {dropDownVisible && suggestion.length>0 && 
                      <View style={{ zIndex: 100, width: '100%', backgroundColor: 'blue' }}>
                        <FlatList
                          style={{ position: 'absolute',}} 
                          data={suggestion}
                          keyExtractor={(item:any) => item?.place_id}
                          renderItem={({ item }) => (
                            <TouchableOpacity
                              style={{ 
                              flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:windowWidth(10),
                              backgroundColor: 'white', width: '100%',paddingHorizontal:2,borderBottomColor:color.blackColor,borderWidth:1 }}
                              onPress={() => {
                                handlePlaceSelectDropDown(item)
                              }
                              }
                            >
                          <View>
                                <PickLocation colors={color.lightRed}/>
                          </View>
                            <Text style={{ color: color.blackColor, fontSize: windowHeight(20) }}>
                              {item.description}
                            </Text>
                          </TouchableOpacity>
                        )}
                        CellRendererComponent={({ children }) => (
                          <View style={{ zIndex: 100, }}>
                            {children}
                          </View>
                        )}
                      />

                    </View>
                  }

            </View>

            <Text style={[styles.titleText]}>Name</Text>
            <View style={{position:"relative"}}>
              <TextInput
                  placeholder='Location Name'
                  style={[styles.textInputStyle]}
                  placeholderTextColor={color.blackColor}
                  onChangeText={(input)=>{setLocationName(input)}}
                  value={locationName}
              />


               
                         
            </View>

            <View style={[styles.buttonContainer]}>
              <TouchableOpacity style={[styles.buttonInnerContainer]} onPress={handleEdit}>
                <Text style={[styles.saveText]}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                  style={[styles.cancelContainer]}
                  onPress={onPressCancel}>
                  {/* <Text style={{fontSize:windowHeight(20),color:color.lightRed}}>Cancel</Text> */}
                  <Image
                    style={[{height: 25, width: 27}]}
                    source={Images.cancel}
                  />
                </TouchableOpacity>  
          </View>

            </View>
            
        </Pressable>




        <Modal visible={showMap} animationType="slide"> 
        <View style={{flex: 1}}> 
          <View style={{flex: 1}}> 
         
            <MapView 
              style={{flex: 1}}  
              initialRegion={{ 
                latitude: 9.03, 
                longitude: 38.74, 
                latitudeDelta: 0.0922, 
                longitudeDelta: 0.0421, 
              }} 
              onRegionChangeComplete={region => {
                setMapSelection(region) 
              }} 
              rotateEnabled={false} 
              customMapStyle={mapCustomStyle} 
            /> 
 
            <View 
              pointerEvents="none" 
              style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                marginLeft: -20, 
                marginTop: -40, 
              }}> 
              <Image 
                source={Images.picker} 
                style={{width: 50, height: 50}} 
                resizeMode="contain" 
              /> 
            </View> 
          </View> 
 
          <View 
            style={[ 
              external.fd_row, 
              external.js_space, 
              external.ai_center, 
              { 
                height: windowHeight(70), 
                borderWidth: 1, 
                borderRadius: 3, 
                borderBottomColor: color.whiteColor, 
                borderRightColor: color.whiteColor, 
                borderLeftColor: color.whiteColor, 
                marginHorizontal: windowWidth(5), 
                paddingHorizontal: windowWidth(10), 
              }, 
            ]}> 
            <Button 
              width={windowWidth(160)} 
              height={windowHeight(50)} 
              backgroundColor={color.red} 
              textColor={color.whiteColor} 
              title="Confirm" 
              onPress={handleMapSelect} 
            /> 
            <Button 
              backgroundColor={color.red} 
              textColor={color.whiteColor} 
              width={windowWidth(160)} 
              height={windowHeight(50)} 
              title="Close" 
              onPress={() => { 
                setShowMap(false); 
              }} 
            /> 
          </View> 
        </View> 
      </Modal>
      
      <AlertModal 
        showModal={showAlert}
        alertMessage={"Please fill all input fields" }
        onPressOk={()=>{setShowAlert(false)}}
        header="Information"
       />
      <AlertModal 
        showModal={alreadyExistAlert}
        alertMessage='This location is already saved.'
        onPressOk={()=>{setAlreadyExistAlert(false)}}
        header="Information"
       />
        <AlertModal 
          showModal={savedLocationAlert} 
          alertMessage='The loction is edited succesfully!' 
          onPressOk={()=>{
            setSavedLocationAlert(false)
            setLocationAddress(null)
            if(onPressCancel){
              onPressCancel()
            }
      
          }}
       />










        
    </Modal>
  )
}

export default EditLocationModal

