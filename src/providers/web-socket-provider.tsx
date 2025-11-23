import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { useMemo, useState, useEffect, useContext, createContext } from 'react';

import { safeJsonParse } from 'src/utils/axios';

import { HOST_API } from 'src/config-global';
import { useAuthContext } from 'src/auth/hooks';

interface WebSocketContextValue {
  client: Client | null;
  connected: boolean;
  publish: (destination: string, body?: any) => boolean;
  subscribe: (destination: string, callback: (message: any) => void) => () => void;
}

const WebSocketContext = createContext<WebSocketContextValue>({
  client: null,
  connected: false,
  publish: () => false,
  subscribe: () => () => { },
});

export const WebSocketProvider = ({ children }: any) => {
  const [stompClient, setStompClient] = useState<Client | null>(null);
  const [connected, setConnected] = useState<boolean>(false);
  const { user } = useAuthContext();

  useEffect(() => {
    if (!user) return;

    const connectWebSocket = () => {
      try {
        const socket = new SockJS(`${HOST_API}/wss`);

        const client = new Client({
          webSocketFactory: () => socket,
          debug: (str: string) => {
            console.debug('STOMP:', str);
          },
          reconnectDelay: 5000,
          heartbeatIncoming: 4000,
          heartbeatOutgoing: 4000,
        });

        client.onConnect = () => {
          console.log('Successfully connected to WebSocket');
          setConnected(true);
        };

        client.onStompError = (frame) => {
          console.error('STOMP protocol error:', frame);
          setConnected(false);
        };

        client.onWebSocketError = (event) => {
          console.error('WebSocket error occurred:', event);
          setConnected(false);
        };

        client.onWebSocketClose = () => {
          console.log('WebSocket connection closed');
          setConnected(false);
        };

        client.activate();
        setStompClient(client);

        return client;
      } catch (error) {
        console.error('Error establishing WebSocket connection:', error);
        setConnected(false);
        return null;
      }
    };

    connectWebSocket();
  }, [user]);

  // Create context value object
  const contextValue = useMemo(
    () => ({
      client: stompClient,
      connected,
      publish: (destination: string, body: any) => {
        if (stompClient && connected) {
          try {
            stompClient.publish({
              destination,
              body: body ? JSON.stringify(body) : undefined,
            });
            console.log(`Message sent to ${destination}:`, body);
            return true;
          } catch (error) {
            console.error('Error publishing message:', error);
            return false;
          }
        }
        console.warn('Cannot publish: WebSocket not connected');
        return false;
      },
      subscribe: (destination: string, callback: (message: any) => void) => {
        if (stompClient && connected) {
          const subscription = stompClient.subscribe(destination, (message) => {
            try {
              // Always use safeJsonParse to handle Snowflake IDs consistently with axios
              const parsedBody = message.body ? safeJsonParse(message.body) : null;
              // Extract content if it exists, otherwise use the parsed body directly
              const finalData = parsedBody?.content || parsedBody;
              callback(finalData);
            } catch (error) {
              console.error('Error parsing WebSocket message:', error);
              // Fallback to raw message body if parsing fails
              callback(message.body);
            }
          });

          return () => subscription.unsubscribe();
        }
        console.warn('Cannot subscribe: WebSocket not connected');
        return () => { };
      },
    }),
    [connected, stompClient]
  );

  return <WebSocketContext.Provider value={contextValue}>{children}</WebSocketContext.Provider>;
};

export const useWebSocket = (): WebSocketContextValue => useContext(WebSocketContext);
