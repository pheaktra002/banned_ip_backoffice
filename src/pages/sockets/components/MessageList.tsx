import React, { useRef, useEffect } from 'react';

import { Box, Paper, Stack, Typography } from '@mui/material';

import { MessageData } from '../types';

interface MessageListProps {
    messages: MessageData[];
    currentUser: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUser }) => {
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <Paper
            elevation={3}
            sx={{
                flexGrow: 1,
                p: 2,
                overflowY: 'auto',
                mb: 2,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {messages.length === 0 ? (
                <Box
                    sx={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Typography variant="body1" color="text.secondary">
                        No messages yet
                    </Typography>
                </Box>
            ) : (
                <Stack spacing={1}>
                    {messages.map((msg, index) => (
                        <Paper
                            key={index}
                            sx={{
                                p: 1,
                                alignSelf: msg.sender === currentUser ? 'flex-end' : 'flex-start',
                                bgcolor: msg.sender === currentUser ? 'primary.light' : 'grey.200',
                                color: msg.sender === currentUser ? 'primary.contrastText' : 'text.primary',
                            }}
                        >
                            <Typography variant="subtitle2">{msg.sender}</Typography>
                            <Typography variant="body2">{msg.content}</Typography>
                        </Paper>
                    ))}
                    <div ref={messagesEndRef} />
                </Stack>
            )}
        </Paper>
    );
};

export default MessageList; 