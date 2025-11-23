import React, { useState } from 'react';

import SendIcon from '@mui/icons-material/Send';
import { TextField, IconButton, InputAdornment } from '@mui/material';

interface MessageInputProps {
    onSendMessage: (message: string) => void;
    connected: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, connected }) => {
    const [inputMessage, setInputMessage] = useState('');

    const handleSend = () => {
        if (!connected || !inputMessage.trim()) return;
        onSendMessage(inputMessage.trim());
        setInputMessage('');
    };

    return (
        <TextField
            fullWidth
            variant="outlined"
            placeholder="Type a message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={!connected}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSend();
                }
            }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton onClick={handleSend} disabled={!connected || !inputMessage.trim()}>
                            <SendIcon />
                        </IconButton>
                    </InputAdornment>
                ),
            }}
        />
    );
};

export default MessageInput; 