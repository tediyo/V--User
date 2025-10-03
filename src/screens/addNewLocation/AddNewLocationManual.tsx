import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  FlatList,
  TextInput,
  Image,
} from 'react-native';
import styles from './style';
import color from '../../themes/appColors';
import {useValues} from '../../../App';
import InputText from './InputComponent';
import {PickLocation, Street} from '../../utils/icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SolidLine from '../../commonComponent/solidLine/index';
import Button from '../../commonComponent/button';
import {ImageBackground} from 'react-native';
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
import {categoryData} from '../../data/categoryData';
import api from '../../api/axiosAPI';

// Initialize SQLite database
const db = openDatabase({name: 'LocationsDB.db'});

type NewLocationProps = NativeStackNavigationProp<RootStackParamList>;

const AddNewLocationManual: React.FC = () => {
  const {t} = useValues();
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

    // Check if category is passed from the previous screen (componentOne)
    if (route.params?.category) {
      setCategory(route.params.category);
    }

    // Fetch recent streets from SQLite database
    fetchRecentStreets();
  }, [route.params?.location, route.params?.category]);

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
    if (!street) {
      setAlertMessage('Please fill in all the fields.');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }

    const locationData = {
      category: category, // Category is already set from the passed param
      street: {
        streetName: street,
        latitude: location?.latitude,
        longitude: location?.longitude,
      },
    };
    try {
      const storedLocations = await AsyncStorage.getItem('storedLocations');
      let locationsArray = [];

      if (storedLocations) {
        // If locations exist, parse the existing data
        locationsArray = JSON.parse(storedLocations);

        // Check if the category already exists, replace it if found
        const existingLocationIndex = locationsArray.findIndex(
          (item: any) => item.category === category,
        );
        if (existingLocationIndex !== -1) {
          locationsArray[existingLocationIndex] = locationData;
        } else {
          // Append the new location to the array if the category doesn't exist
          locationsArray.push(locationData);
        }
      } else {
        // If no locations exist, start with the new location
        locationsArray = [locationData];
      }

      // Store the updated array back into AsyncStorage
      await AsyncStorage.setItem(
        'storedLocations',
        JSON.stringify(locationsArray),
      );

      const inasync = await AsyncStorage.getItem('storedLocations');
      navigation.navigate('Drawer');


      // Send the data to the server
      await api.post('/api/v1/Streets', locationData);
    } catch (error: any) {
      console.error(
        'Error saving location or sending data to server:',
        error.message,
      );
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
      <View style={styles.card}>
        {/* Image on the left of the item */}

        <View style={styles.images}>
          <Image
            source={Images.Activity}
            // Replace with your image path
            style={styles.image}
          />
        </View>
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
      const apiKey = 'AIzaSyBUSJ5CLg9vjsYtgDGfYHdwouq2ddY4PJs'; // Replace with your API key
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

  return (
    <View
      style={{backgroundColor: color.whiteColor, height: windowHeight(896)}}>
      <View style={styles.UpperCardManual}>
        <View style={styles.AddNewLocation}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            {/* <LocationHeader  value={t('auth.addNewLocation')} /> */}

            <Text style={styles.textTitle}>Add Your {category} Address</Text>

            <TouchableOpacity
              style={styles.skipButton}
              onPress={() => navigation.navigate('Drawer')}>
              <Text style={styles.skipButtonText}>{t('auth.Skip_Button')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Image source={images.Location} style={styles.bgImage} />

      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={styles.inputContainer}>
          <InputText
            placeholder={t('auth.street')}
            value={street}
            onChangeText={handleChangeText}
            icon={<Street />}
          />

          {suggestions.length > 0 && (
            <FlatList
              data={suggestions}
              renderItem={({item}) => (
                <TouchableOpacity
                  onPress={() =>
                    handleSuggestionPress(item.place_id, item.description)
                  }>
                  <View style={styles.suggestionItem}>
                    <Text style={styles.suggestionItemList}>
                      {item.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={item => item.place_id} // Unique key for suggestions
              style={styles.suggestionList}
            />
          )}
        </View>
        <View style={styles.verticalLine}></View>
        <View style={styles.mapButtonContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MapScreenManual', {category})}>
            <Image
              source={Images.mapPicker}
              style={{width: windowWidth(55), height: windowHeight(60)}}
            />
            {/* <PickLocation width={45} height={95} /> */}
          </TouchableOpacity>
        </View>
      </View>

      <View>
        <FlatList
          data={recentStreets}
          renderItem={renderRecentStreet}
          keyExtractor={item => item.id.toString()} // Ensure id exists in data
          style={styles.flatList}
        />
      </View>
      <View style={styles.AddNewLocationButton}>
        <Button
          title={t('auth.confirmLocation')}
          onPress={handleAddLocation}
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

export default AddNewLocationManual;
