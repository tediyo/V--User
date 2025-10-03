import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  FlatList,
  TextInput,
  Image
} from 'react-native';
import styles from './style';
import color from '../../themes/appColors';
import { useValues } from '../../../App';
import InputText from './InputComponent';
import {PickLocation, Street} from '../../utils/icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SolidLine from '../../commonComponent/solidLine/index';
import Button from '../../commonComponent/button';
import { ImageBackground } from 'react-native';
import AlertModal from './../../components/alertModal';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import {useNavigation, useRoute} from '@react-navigation/native';
import {openDatabase} from 'react-native-sqlite-storage';
import LocationCategory from './locationCategory';
import LocationHeader from '../../commonComponent/locationHeader';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import images from '../../utils/images';
import Images from '../../utils/images';
import axios from 'axios';
import api from '../../api/axiosAPI';

// Initialize SQLite database
const db = openDatabase({name: 'LocationsDB.db'});

type NewLocationProps = NativeStackNavigationProp<RootStackParamList>;

const AddNewLocation: React.FC = () => {
  const {  t } = useValues();
  const [street, setStreet] = useState('');
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [recentStreets, setRecentStreets] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]); // State for suggestions
  const [showCategoryInput, setShowCategoryInput] = useState(true); // State to manage category input field

  const navigation = useNavigation<NewLocationProps>();
  const route = useRoute();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');

  useEffect(() => {
    // Create the SQLite table if it doesn't exist
    db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS Locations (id INTEGER PRIMARY KEY AUTOINCREMENT, street TEXT, latitude REAL, longitude REAL, category TEXT)',
        [],
        error => console.error('Error creating table:', error.message),
      );
    });

    // Check if location is passed from MapScreen
    if (route.params?.location) {
      setLocation(route.params.location);
    }

    // Fetch recent streets from SQLite database
    fetchRecentStreets();
  }, [route.params?.location]);

  const fetchRecentStreets = () => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Locations ORDER BY id DESC LIMIT 3',
        [],
        (tx, results) => {
          const streets = [];
          for (let i = 0; i < results.rows.length; i++) {
            streets.push(results.rows.item(i));
          }
          setRecentStreets(streets);
        },
        error => console.error('Error fetching recent streets:', error.message),
      );
    });
  };

  const handleAddLocation = async () => {
    if (!street || !category) {
      setAlertMessage('Please fill in all the fields.');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }
  
    // Data to be sent and stored
    const locationData = {
      category: category,
      street: {
        streetName: street,
        latitude: location?.latitude,
        longitude: location?.longitude,
      },
    };
    try {
      // Insert the new location into the SQLite database
      await new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'INSERT INTO Locations (street, latitude, longitude, category) VALUES (?, ?, ?, ?)',
            [street, location?.latitude, location?.longitude, category],
            () => {
              resolve();
              setAlertMessage('Location added successfully!');
              setAlertHeader('Success');
              setShowAlert(true);
              fetchRecentStreets(); // Refresh recent streets
              navigation.navigate('MyTabs'); // Navigate to home screen
            },
            error => {
              reject(error);
              console.error('Error saving location:', error.message);
            },
          );
        });
      });
    
      // Store only the latest street and category in AsyncStorage
      await AsyncStorage.setItem('storedLocations', JSON.stringify([locationData]));
    
      // Send the data to the server
      await api.post('/api/v1/Streets', locationData);
    }
    catch (error) {
      console.error('Error saving location or sending data to server:', error.message);
    }
  };

  const handleRecentStreetPress = (streetName: string) => {
    setStreet(streetName);
  };

  const renderRecentStreet = ({
    item,
  }: {
    item: {
      id: number;
      street: string;
      latitude: number;
      longitude: number;
      category: string;
    };
  }) => (
    <TouchableOpacity onPress={() => handleRecentStreetPress(item.street)}>
      <View style={styles.card }>
        {/* Image on the left of the item */}
        
         
          < View style={styles.images}>
          <Image
          source={Images.Activity} 
          // Replace with your image path
          style={styles.image}
        /></View>
        <View>
         <Text style={styles.cardText}>
            {item.street ? (
              item.street // If street name exists, display it
            ) : (
              <Text style={styles.cardSubText}>
                Lat: {item.latitude}, Lon: {item.longitude}
              </Text>
            )}
            {/* <View style={styles.horizontalLine}>
            
            </View> */}
          </Text>
          <View style={styles.solidLine}>
                        <SolidLine />
                    </View>
          </View>
          {/* <View style={styles.horizontalLine}>
            
         </View> */}
        </View>
      
         {/* </View> */}
    </TouchableOpacity>
  );
  const fetchSuggestions = async (query: string) => {
    if (!query) {
      setSuggestions([]);
      return;
    }

    try {
      const apiKey = 'AIzaSyAipwfWeDED2wRy1wlaxD8lC0douBeBFXA'; // Replace with your API key
      const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${query}&key=${apiKey}`;

      const response = await axios.get(url);
      const predictions = response.data.predictions;

      setSuggestions(predictions);
    } catch (error) {
      console.error('Error fetching suggestions:', error.message);
    }
  };

  const handleChangeText = (text: string) => {
    setStreet(text);
    fetchSuggestions(text);
  };

  const handleSuggestionPress = (placeId: string, description: string) => {
    setStreet(description);
    setSuggestions([]);
    // Fetch place details using placeId if needed
    // You can use another API call here to get detailed information about the place
  };

  const handleCategorySelect = (selectedCategory: string) => {
    setCategory(selectedCategory);
  
    // Assuming t('auth.other') returns the string "Other"
    const otherCategory = 'auth.other';
  
    if (selectedCategory === otherCategory) {
      setShowCategoryInput(true);
    } else {
      setShowCategoryInput(false);
    }
  };
  

  return (
    
    
    <View style={{ backgroundColor: color.whiteColor , height:windowHeight(896)}}>
     
      <View style={styles.UpperCard}>
        <View style={styles.AddNewLocation}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <LocationHeader  value={t('auth.addNewLocation')} />

            {/* <LocationHeader
                value={t('auth.addNewLocation')}
                style={styles.headerText}
            /> */}
            
            <TouchableOpacity
              style={styles.skipButton}
              onPress={() => navigation.navigate('MyTabs')}>
              <Text style={styles.skipButtonText}>{t('auth.Skip_Button')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <LocationCategory setCategory={handleCategorySelect} />
      </View>

      
       
      {/* <ImageBackground
        source={images.Location} // Provide the correct image path
        style={styles.backgroundImage } // Customize the size of the image background
        resizeMode="stretch" // Adjust this based on your needs (e.g., cover, contain, stretch)
      > */}
      {/* Add the background image positioned to the right */}
                   <Image 
                        source={images.Location} 
                        style={styles.bgImage} 
                    />
                    

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          
    
          <View style={styles.inputContainer}>
            <InputText
              placeholder={t('auth.street')}
              value={street}
              onChangeText={handleChangeText}
              icon={<Street />}
            />
            
            {/* Conditionally render the category input field */}
        {showCategoryInput && (
             <View style={styles.inputCatagory}>
            <InputText
              placeholder={t('auth.enterCatagory')}
              //value={category || ''}//value={category }
              onChangeText={setCategory}
              icon={null}
              //setShowCategoryInput(true);
            />
           </View>
        )}
            {suggestions.length > 0 && (
              <FlatList
                data={suggestions}
                renderItem={({item}) => (
                  <TouchableOpacity
                    onPress={() =>
                      handleSuggestionPress(item.place_id, item.description)
                    }>
                    <View style={styles.suggestionItem}>
                      <Text style={styles.suggestionItemList}>{item.description}</Text>
                    </View>
                  </TouchableOpacity>
                )}
                keyExtractor={item => item.place_id} // Unique key for suggestions
                style={styles.suggestionList}
              />
            )}
          </View>
 <View style={styles.verticalLine}>

 </View>
          <View style={styles.mapButtonContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('MapScreen')}>
              <Image source={Images.mapPicker} style={{ width: windowWidth(55), height: windowHeight(60)  }} />
              {/* <PickLocation width={45} height={95} /> */}
            </TouchableOpacity>
          </View>
          
        </View>

      <View >
        <FlatList 
          data={recentStreets}
          renderItem={renderRecentStreet}
          keyExtractor={item => item.id.toString()} // Ensure id exists in data
          style={styles.flatList}
        />

       
      </View>
      <View style={styles.AddNewLocationButton }>
          <Button title= {t('auth.confirmLocation')}onPress={handleAddLocation}
            //{color.lightGreen}
           // title={t('auth.getOtp')}
                // onPress={handleSubmit}
                // width={windowWidth(237)}
                 textColor={color.whiteColor}
                 backgroundColor={color.lightRed}
                 borderColor={color.blackColor}
                 borderWidth={1}
                 height={windowHeight(55)}
                 fontSize={24}
            />
        </View>
        <AlertModal
            showModal={showAlert}
            onPressOk={() => {
              setShowAlert(false);
            }}
            alertMessage={alertMessage}
            header={alertHeader}
            backgroundColor={color.whiteColor}
            messageTextColor={color.lightRed}
            headerTextColor={color.lightRed}
            borderColor={color.lightRed}
          />
    </View>
   
  );
};

export default AddNewLocation;
