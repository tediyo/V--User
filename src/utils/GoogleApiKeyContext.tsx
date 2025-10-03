import React, {createContext, useContext, useEffect, useState} from 'react';
import api from '../api/axiosAPI';

interface GoogleApiKeyContextType {
  googleApiKey: string;
}

const GoogleApiKeyContext = createContext<GoogleApiKeyContextType | undefined>(
  undefined,
);

export const GoogleApiKeyProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [googleApiKey, setGoogleApiKey] = useState<string>('');

  const fetchGoogleApiKey = async () => {
    try {
      // //console.log('API Response:');
      const response = await api.get<{mapKey: string}>(
        '/api/v1/user/basicSetting',
      );

      if (response && response?.mapKey) {
        setGoogleApiKey(response.mapKey);
      } else {
        console.error('Google API Key not found in response');
      }
    } catch (error) {
      console.error('Error fetching Google API Keyyyy:', error);
    }
  };

  useEffect(() => {
    fetchGoogleApiKey();
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!googleApiKey) {
        fetchGoogleApiKey();
      }
    }, 2000);

    if (googleApiKey) {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [googleApiKey]);

  return (
    <GoogleApiKeyContext.Provider value={{googleApiKey}}>
      {children}
    </GoogleApiKeyContext.Provider>
  );
};

export const useGoogleApiKey = () => {
  const context = useContext(GoogleApiKeyContext);
  if (context === undefined) {
    throw new Error(
      'useGoogleApiKey must be used within a GoogleApiKeyProvider',
    );
  }
  return context;
};
