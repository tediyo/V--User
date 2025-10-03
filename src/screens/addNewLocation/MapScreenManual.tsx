import React, { useState, useEffect } from 'react';
import {
  View, Alert, Text, Modal, StyleSheet, TouchableOpacity, SafeAreaView,
  Pressable,
  Image
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { openDatabase } from 'react-native-sqlite-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useValues } from '../../../App';
import axios from 'axios';
import Button from '../../commonComponent/button';
import color from '../../themes/appColors';
import LocationCategory from './locationCategory';
import AlertModal from './../../components/alertModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../api/api';
import styles from './style';

import modalStyles from './modalStyles';
import LocationHeader from '../../commonComponent/locationHeader';
import { windowHeight, windowWidth } from '../../themes/appConstant';


import { Back } from '../../utils/icons';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

import { headerPropType } from './types';


import images from '../../utils/images';
import Images from '../../utils/images';

const googlePlacesApiKey = 'AIzaSyAipwfWeDED2wRy1wlaxD8lC0douBeBFXA'; // Replace with your actual Google API key

const MapScreenManual = () => {
  const route = useRoute();
  const { category } = route.params;
  const navigation = useNavigation();
  const { textColorStyle, bgContainer, imageRTLStyle, viewRTLStyle } = useValues();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertHeader, setAlertHeader] = useState('');

  const initialRegion = {
    latitude: 9.145,  // Latitude for Addis Ababa
    longitude: 40.489673, // Longitude for Addis Ababa
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleRegionChangeComplete = async (region) => {
    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${region.latitude},${region.longitude}&key=${googlePlacesApiKey}`;
      const response = await axios.get(url);
      const placeName = response.data.results[0]?.formatted_address || 'Unknown Place';

      setSelectedLocation({ latitude: region.latitude, longitude: region.longitude, placeName });
    } catch (error) {
      console.error('Error fetching place details:', error.message);
      setSelectedLocation({ latitude: region.latitude, longitude: region.longitude, placeName: 'Unknown Place' });
    }
  };

  const handleConfirmLocation = async () => {
    if (!selectedLocation) {
      setAlertMessage('Please scroll the map to select a location.');
      setAlertHeader('Error');
      setShowAlert(true);
      return;
    }

    try {
      const locationData = {
        Category: category,
        Street: {
          streetName: selectedLocation.placeName,
          latitude: selectedLocation.latitude,
          longitude: selectedLocation.longitude,
        },
      };

      await AsyncStorage.setItem('selectedLocation', JSON.stringify(locationData));

      setAlertMessage('Location saved successfully!');
      setAlertHeader('Success');
      setShowAlert(true);

      // Navigate after saving or sending location
      navigation.navigate('AddNewLocationManual', { location: selectedLocation });
    } catch (error) {
      console.error('Error confirming location:', error.message);
    }
  };
  const goBack = () => {
    navigation.navigate('AddNewLocationManual');
  };

  return (
    <View style={styles.container}>
      <View style={styles.upperCard}>
        <Pressable onPress={goBack}>
          <View style={[styles.container1, { backgroundColor: color.lightRed }, { transform: [{ scale: imageRTLStyle }] }]}>
            <Image source={images.backIcon} style={{ width: 45, height: 45 }} />
          </View>
        </Pressable>
        <Text style={styles.textTitleMap}>Add Your {category} Address</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        onRegionChangeComplete={handleRegionChangeComplete}
      >
        {/* Fixed Marker at the center of the map */}
      </MapView>

      {/* Marker remains fixed at the center */}
      <View style={styles.markerFixed}>
        <Image source={Images.mapMarker} style={{ width: 40, height: 40 }} resizeMode="contain" />
      </View>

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
                <Text style={modalStyles.infoText}>Place Name: {selectedLocation.placeName}</Text>
                <Text style={modalStyles.infoText}>Latitude: {selectedLocation.latitude}</Text>
                <Text style={modalStyles.infoText}>Longitude: {selectedLocation.longitude}</Text>
              </>
            )}
            <TouchableOpacity style={modalStyles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={modalStyles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.buttonContainerMap}>
        <Button
          height={windowHeight(55)}
          title="Confirm Location"
          onPress={handleConfirmLocation}
          textColor={color.whiteColor}
          backgroundColor={color.lightRed}
        />
      </View>

      <AlertModal
        showModal={showAlert}
        onPressOk={() => setShowAlert(false)}
        alertMessage={alertMessage}
        header={alertHeader}
      />
    </View>
  );
};

export default MapScreenManual;
