import React from 'react';

import { Alert } from '@mui/material';

interface ConnectionStatusProps {
    connected: boolean;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ connected }) => (
    <Alert severity={connected ? 'success' : 'error'} sx={{ mb: 2 }}>
        Status: {connected ? 'Connected' : 'Disconnected'}
    </Alert>
);

export default ConnectionStatus; 