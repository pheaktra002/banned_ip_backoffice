import React, { useState, useEffect } from 'react';

import { Box } from '@mui/material';

import { useMockedUser } from 'src/hooks/use-mocked-user';

import { useWebSocket } from 'src/providers/web-socket-provider';

import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import { MessageData, ServerResponse } from './types';
import ConnectionStatus from './components/ConnectionStatus';

const ChatComponent: React.FC = () => {
  const { client, connected, publish } = useWebSocket();
  const [messages, setMessages] = useState<MessageData[]>([]);
  const { user } = useMockedUser();
  const currentUser = `${user?.firstName} ${user?.lastName}` || 'Unknown';

  useEffect(() => {
    if (!client || !connected) return undefined;

    const subscription = client.subscribe('/topic/public', (message) => {
      try {
        const response: ServerResponse = JSON.parse(message.body);
        let parsedMessage: MessageData | null = null;

        // Try to extract a MessageData object from response.message or response.data
        if (response.message) {
          parsedMessage = JSON.parse(response.message);
        } else if (response.data) {
          if (typeof response.data === 'string') {
            parsedMessage = JSON.parse(response.data);
          } else if (typeof response.data === 'object') {
            parsedMessage = response.data.body || response.data;
          }
        }

        if (parsedMessage) {
          setMessages((prev) => [...prev, parsedMessage]);
        }
      } catch (error) {
        console.error('Error processing message:', error);
        setMessages((prev) => [
          ...prev,
          { sender: 'System', content: `Received: ${message.body}` },
        ]);
      }
    });

    return () => subscription.unsubscribe();
  }, [client, connected]);

  const handleSendMessage = (content: string) => {
    const messageData: MessageData = {
      sender: currentUser,
      content,
      type: 'CHAT',
    };

    if (publish('/app/chat', messageData)) {
      setMessages((prev) => [...prev, messageData]);
    } else {
      alert('Failed to send message. Please check your connection.');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '80vh', p: 2 }}>
      <ConnectionStatus connected={connected} />
      <MessageList messages={messages} currentUser={currentUser} />
      <MessageInput onSendMessage={handleSendMessage} connected={connected} />
    </Box>
  );
};

export default ChatComponent;
