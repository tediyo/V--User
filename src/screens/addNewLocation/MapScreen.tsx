import React, { useState, useEffect } from 'react';
import {
  View, Alert, Text, Modal, StyleSheet, TouchableOpacity, SafeAreaView,
  Pressable,
  Image,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { openDatabase } from 'react-native-sqlite-storage';
import { useNavigation } from '@react-navigation/native';
import { useValues } from '../../../App';
import axios from 'axios';
import Button from '../../commonComponent/button';
import color from '../../themes/appColors';
import LocationCategory from './locationCategory';
import AlertModal from './../../components/alertModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import modalStyles from './modalStyles';
import LocationHeader from '../../commonComponent/locationHeader';
import { windowHeight, windowWidth } from '../../themes/appConstant';


import { Back } from '../../utils/icons';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';



import images from '../../utils/images';
import Images from '../../utils/images';
import api from '../../api/axiosAPI';

// Initialize SQLite database
const db = openDatabase({ name: 'LocationsDB.db' });

// Replace with your actual Google Places API key
const googlePlacesApiKey = 'AIzaSyAipwfWeDED2wRy1wlaxD8lC0douBeBFXA';

const MapScreen = () => {
  const { textColorStyle, bgContainer, imageRTLStyle, viewRTLStyle } = useValues();
  const { t } = useValues();
  const [selectedLocation, setSelectedLocation] = useState<{ latitude: number; longitude: number; placeName: string | null } | null>(null);
  const [category, setCategory] = useState<string>(''); // State to manage category
  const [modalVisible, setModalVisible] = useState(false); // State to manage modal visibility
  const navigation = useNavigation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');


  const handleMapPress = async (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;

    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googlePlacesApiKey}`;
      const response = await axios.get(url);
      const placeName = response.data.results[0]?.formatted_address || 'Unknown Place';

      setSelectedLocation({ latitude, longitude, placeName });
      setModalVisible(true); // Show the modal when location is selected
    } catch (error) {
      console.error('Error fetching place details:', error.message);
      setSelectedLocation({ latitude, longitude, placeName: 'Unknown Place' });
      setModalVisible(true); // Show the modal even if place name fetch fails
    }
  };

  const handleMarkerDragEnd = (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setSelectedLocation((prev) => prev ? { ...prev, latitude, longitude } : { latitude, longitude, placeName: 'Unknown Place' });
  };

  const handleConfirmLocation = async () => {
    if (!category) {
      setAlertMessage('Please select a category.');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }

    if (!selectedLocation) {
      setAlertMessage('Please select a location on the map.');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }

    try {
      // Prepare data in the required format
      const locationData = {
        Catagory: category,
        Street: {
          streetName: selectedLocation.placeName,
          latitude: selectedLocation.latitude,
          longitude: selectedLocation.longitude,
        }
      };

      await AsyncStorage.setItem('selectedLocation', JSON.stringify(locationData));
      db.transaction((tx) => {
        tx.executeSql(
          'INSERT INTO Locations (latitude, longitude, street, category) VALUES (?, ?, ?, ?)',
          [selectedLocation.latitude, selectedLocation.longitude, selectedLocation.placeName, category],
          () => {
            setAlertMessage('Location saved successfully!');
            setAlertHeader('Success');
            setShowAlert(true);
            navigation.navigate('MyTabs');

            api.post('/api/v1//locations', {
              latitude: selectedLocation.latitude,
              longitude: selectedLocation.longitude,
              placeName: selectedLocation.placeName,
              category: category,
            })
              .then((response) => {
                navigation.navigate('AddNewLocation', { location: selectedLocation });
              })
              .catch((error) => {
                console.error('Error sending data to server:', error.message);
              });
          },
          (error) => console.error('Error saving location:', error.message)
        );
      });
    } catch (error) {
      console.error('Error confirming location:', error.message);
    }
  };

  const handleCategorySelect = (selectedCategory: string) => {
    setCategory(selectedCategory);
  };
  const goBack = () => {
    navigation.navigate('AddNewLocation');
  };

  return (
    <View style={styles.container}>
      {/* Upper card for handling LocationCategory */}
      <View style={styles.upperCard}>
        <Pressable
          onPress={() => goBack()}
          style={{
            // flexGrow: flexGrowValue as number,
            // flexDirection: viewRTLStyle,

          }}>
          <View
            style={[
              styles.container1,
              { backgroundColor: color.lightRed },
              { transform: [{ scale: imageRTLStyle }] },
            ]}>
            <Image source={Images.backIcon} style={{ width: 45, height: 45 }} />
            {/* <Back /> */}

          </View>

        </Pressable>
        <View style={{ top: windowHeight(-15), left: windowWidth(18) }}>
          <LocationHeader value={t('auth.addNewLocation')} />
        </View>
        <LocationCategory setCategory={handleCategorySelect} />
      </View>

      <MapView
        style={styles.map}
        onPress={handleMapPress}
        initialRegion={{
          latitude: 9.145,  // Latitude for Addis Ababa
          longitude: 40.489673, // Longitude for Addis Ababa
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {selectedLocation && (
          <Marker
            coordinate={{ latitude: selectedLocation.latitude, longitude: selectedLocation.longitude }}
            draggable
            onDragEnd={handleMarkerDragEnd}
          />
        )}
      </MapView>

      {/* Modal for showing location details */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <View style={modalStyles.modalOverlay}>
          <View style={modalStyles.modalContainer}>
            {selectedLocation && (
              <>
                <Text style={modalStyles.infoText}>Place Name:{" "} {selectedLocation.placeName}</Text>
                <Text style={modalStyles.infoText}>Latitude:{" "} {selectedLocation.latitude}</Text>
                <Text style={modalStyles.infoText}>Longitude:{" "} {selectedLocation.longitude}</Text>
              </>
            )}
            <TouchableOpacity style={modalStyles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={modalStyles.closeButtonText}>{t('auth.Close')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.buttonContainer}>
        <Button
          title={t('auth.confirmLocation')}
          onPress={handleConfirmLocation}
          textColor={color.whiteColor}
          backgroundColor={color.lightRed}
          borderColor={color.lightRed}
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

export default MapScreen;


// Styles for the modal

