import {useEffect, useState} from 'react';
import api from './axiosAPI';

const useFetchGoogleApiKey = () => {
  const [googleApiKey, setGoogleApiKey] = useState<string>(' ');

  const fetchGoogleApiKey = async () => {
    try {
      const response = await api.get<{mapKey: string}>('/user/basicSetting');

      if (response && response.mapKey) {
        setGoogleApiKey(response.mapKey);
      } else {
        console.error('Google API Key not found in response');
      }
    } catch (error) {
      console.error('Error fetching Google API Key:', error);
    }
  };

  useEffect(() => {
    fetchGoogleApiKey();
  }, []);
  return {googleApiKey};
};

export default useFetchGoogleApiKey;
