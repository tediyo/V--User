import React, { createContext, useState, useEffect, useContext, useCallback, ReactNode } from 'react';
import { getData } from './asyncStorage';

interface WebSocketContextType {
  isDriverPositionSocketConnected: boolean;
  lastPosition: any;
  sendPosition: (msg: any) => void;
}

const DriverPositionWebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

const WS_URL = 'wss://socket.bingetgroup.com/locationStream';
const RECONNECT_INTERVAL = 5000; 

interface WebSocketProviderProps {
  children: ReactNode;
}

export const DriverPositionWebSocketProvider: React.FC<WebSocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isDriverPositionSocketConnected, setIsDriverPositionSocketCOnnected] = useState<boolean>(false);
  const [lastPosition, setLastPosition] = useState<any>(null);

  const connectWebSocket = useCallback(async () => {
    const user:any = await getData('user')
    const userInfo = JSON.parse(user);
    const userId:any = userInfo.id || "6";
    const ws = new WebSocket(`${WS_URL}?socketId=${userId}`);

    ws.onopen = () => {
      //console.log('Driver WebSocket connection opened');
      setIsDriverPositionSocketCOnnected(true);
    };

    ws.onmessage = (event) => {
      const messageData = JSON.parse(event.data);
      setLastPosition(messageData);
      //console.log("Driver position WebSocket Message:", messageData);
    };

    ws.onclose = () => {
      //console.log('Driver position WebSocket connection closed. Trying to reconnect...');
      setIsDriverPositionSocketCOnnected(false);
      setTimeout(connectWebSocket, RECONNECT_INTERVAL); // Reconnect after delay
    };

    ws.onerror = (error: any) => {
      console.error('Driver position WebSocket error:', error.message);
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

  const sendPosition = (msg: any) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(msg));
    } else {
      console.warn('WebSocket is not open. Unable to send message.');
    }
  };

  return (
    <DriverPositionWebSocketContext.Provider value={{ isDriverPositionSocketConnected, lastPosition, sendPosition }}>
      {children}
    </DriverPositionWebSocketContext.Provider>
  );
};

export const useDriverPositionWebSocket = (): WebSocketContextType => {
  const context = useContext(DriverPositionWebSocketContext);
  if (!context) {
    throw new Error('DriverPositionWebSocketContext must be used within a DriverPositionWebSocketProvider');
  }
  return context;
};
