import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from 'react';
import NetInfo from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import {windowHeight} from '../themes/appConstant';

interface NetworkContextType {
  isConnected: boolean;
}

const NetworkContext = createContext<NetworkContextType>({isConnected: true});

export const NetworkProvider = ({children}: {children: ReactNode}) => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (!state.isConnected) {
        Toast.show({
          type: 'error',
          text1: 'No Internet Connection',
          text2: 'Please check your connection.',
          position: 'bottom',
          bottomOffset: 50,
          autoHide: false,
          swipeable: false,
        });
      } else if (!isConnected) {
        Toast.hide();
        Toast.show({
          type: 'success',
          text1: 'Connection Restored',
          text2: 'You are back online.',
          visibilityTime: 3000,
          position: 'bottom',
          bottomOffset: 50,
        });
      }
      setIsConnected(!!state.isConnected);
    });

    return () => unsubscribe();
  }, [isConnected]);

  return (
    <NetworkContext.Provider value={{isConnected}}>
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetwork = () => useContext(NetworkContext);
