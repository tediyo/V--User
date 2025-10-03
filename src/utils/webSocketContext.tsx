import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  useCallback,
  ReactNode,
} from 'react';
import {WEB_SOCKET_URL} from '@env';
import {getData} from './asyncStorage';
import messaging from '@react-native-firebase/messaging';
import {types} from './pushTypeEnums';
interface WebSocketContextType {
  isConnected: boolean;
  lastMessage: any;
  sendMessage: (msg: any) => void;
  setLastMessage: (msg: any) => any;
  lastMessageType: any;
  cancelRide: any;
  noDriverFound: any;
  tripStarted: any;
  activeTrip: any;
  driverArrived: any;
  driverFound: any;
  searchingForDriver: any;
  nearByDrivers: any;
  endTrip: any;
  TRIP_CREATED: any;
  tripAccepted: any;

  setCancelRide: (msg?: any) => void;
  setNoDriverFound: (msg?: any) => void;
  setTripStarted: (msg?: any) => void;
  setActiveTrip: (msg?: any) => void;
  setDriverArrived: (msg?: any) => void;
  setDriverFound: (msg?: any) => void;
  setSearchingForDriver: (msg?: any) => void;
  setNearByDrivers: (msg?: any) => void;
  setEndTrip: (msg?: any) => void;
  setTRIP_CREATED: (msg?: any) => void;
  setTripAccepted: (msg?: any) => void;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(
  undefined,
);
//10.0.102.66:6067/notifications?socketId=6+
const WS_URL = 'wss://socket.bingetgroup.com/notifications';
const RECONNECT_INTERVAL = 5000;

interface WebSocketProviderProps {
  children: ReactNode;
}

export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({
  children,
}) => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [lastMessageType, setLastMessageType] = useState<any>(null);

  const [nearByDrivers, setNearByDrivers] = useState();
  const [searchingForDriver, setSearchingForDriver] = useState();
  const [driverFound, setDriverFound] = useState();
  const [driverArrived, setDriverArrived] = useState();
  const [activeTrip, setActiveTrip] = useState();
  const [tripStarted, setTripStarted] = useState();
  const [noDriverFound, setNoDriverFound] = useState();
  const [cancelRide, setCancelRide] = useState<any>(null);
  const [endTrip, setEndTrip] = useState<any>(null);
  const [TRIP_CREATED, setTRIP_CREATED] = useState<any>(null);
  const [tripAccepted, setTripAccepted] = useState<any>(null);

  // Function to handle reconnection
  const connectWebSocket = useCallback(async () => {
    const user: any = await getData('user');
    const userInfo = JSON.parse(user);
    const userId: any = userInfo.id;
    const ws = new WebSocket(`${WS_URL}?socketId=${userId}`);
    ws.onopen = () => {
      setIsConnected(true);
    };

    const listenForMessages = () => {
      messaging().onMessage(async (remoteMessage: any) => {
        const messageData = JSON.parse(remoteMessage.data?.body);
        setLastMessage(messageData);

        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.searchingForDriver.toUpperCase()
        ) {
          setSearchingForDriver(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.nearByDriver.toUpperCase()
        ) {
          setNearByDrivers(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.acceptedRide.toUpperCase()
        ) {
          setDriverFound(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.driverArrived.toUpperCase()
        ) {
          setDriverArrived(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.tripStarted.toUpperCase()
        ) {
          setTripStarted(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.tripTracking.toUpperCase()
        ) {
          setActiveTrip(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.noDriverFound.toUpperCase()
        ) {
          setNoDriverFound(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.tripCanceled.toUpperCase()
        ) {
          setCancelRide(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() ==
          types.TRIP_CREATED.toUpperCase()
        ) {
          setTRIP_CREATED(messageData);
        }
        if (
          remoteMessage.data?.type.toUpperCase() == types.endTrip.toUpperCase()
        ) {
          setEndTrip(messageData);
        }
      });
    };
    listenForMessages();
    ws.onclose = () => {
      setIsConnected(false);
      setTimeout(connectWebSocket, RECONNECT_INTERVAL); // Reconnect after delay
    };

    ws.onerror = error => {
      // console.error('WebSocket error:', error.message);
      ws.close(); // Close the connection and try to reconnect
    };

    setSocket(ws);
  }, []);

  useEffect(() => {
    connectWebSocket(); // Connect to the WebSocket server on mount

    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [connectWebSocket]);

  // Send message via WebSocket
  const sendMessage = (msg: any) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(msg));
    } else {
      console.warn('WebSocket is not open. Unable to send message.');
    }
  };

  return (
    <WebSocketContext.Provider
      value={{
        isConnected,
        lastMessage,
        TRIP_CREATED,
        sendMessage,
        setLastMessage,
        lastMessageType,
        cancelRide,
        noDriverFound,
        tripStarted,
        activeTrip,
        driverArrived,
        driverFound,
        searchingForDriver,
        nearByDrivers,
        endTrip,
        tripAccepted,
        setCancelRide,
        setNoDriverFound,
        setTripStarted,
        setActiveTrip,
        setDriverArrived,
        setDriverFound,
        setSearchingForDriver,
        setNearByDrivers,
        setEndTrip,
        setTRIP_CREATED,
        setTripAccepted
      }}>
      {children}
    </WebSocketContext.Provider>
  );
};

// Custom hook to use WebSocket context
export const useWebSocket = (): WebSocketContextType => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};
