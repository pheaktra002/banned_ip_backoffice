import { useState } from 'react';

import {
  Box,
  Card,
  Stack,
  Alert,
  Button,
  Select,
  MenuItem,
  TextField,
  Typography,
  InputLabel,
  FormControl,
} from '@mui/material';

import { HOST_API } from 'src/config-global';
import { useAuthContext } from 'src/auth/hooks';

// Test component for notification system
export default function NotificationTest() {
  const { user } = useAuthContext();
  const [selectedType, setSelectedType] = useState('pharmacist');
  const [message, setMessage] = useState('Test notification message');
  const [userId, setUserId] = useState(user?.id?.toString() || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>('');

  const testTypes = [
    { value: 'pharmacist', label: 'Pharmacist Notification', endpoint: '/api/v1/test-notifications/pharmacist' },
    { value: 'doctor', label: 'Doctor Notification', endpoint: '/api/v1/test-notifications/doctor' },
    { value: 'admin', label: 'Admin Notification', endpoint: '/api/v1/test-notifications/admin' },
    { value: 'user', label: 'User Notification', endpoint: '/api/v1/test-notifications/user' },
    { value: 'broadcast', label: 'Broadcast Notification', endpoint: '/api/v1/test-notifications/broadcast' },
  ];

  const sendTestNotification = async () => {
    setLoading(true);
    setResult('');

    try {
      const selectedTest = testTypes.find(t => t.value === selectedType);
      if (!selectedTest) return;

      let url = `${HOST_API}${selectedTest.endpoint}`;

      if (selectedType === 'user') {
        url += `/${userId}`;
      }

      url += `?message=${encodeURIComponent(message)}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.accessToken}`,
        },
      });

      if (response.ok) {
        setResult('✅ Test notification sent successfully!');
      } else {
        const errorText = await response.text();
        setResult(`❌ Failed to send notification: ${errorText}`);
      }
    } catch (error) {
      setResult(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ p: 3, maxWidth: 600, mx: 'auto', mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        🔔 Notification System Test
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Test the real-time notification system using backend test endpoints.
        Make sure WebSocket connection is active to receive notifications.
      </Typography>

      <Stack spacing={3}>
        <FormControl fullWidth>
          <InputLabel>Notification Type</InputLabel>
          <Select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            label="Notification Type"
          >
            {testTypes.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          multiline
          rows={2}
        />

        {selectedType === 'user' && (
          <TextField
            fullWidth
            label="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter user ID to send notification to"
          />
        )}

        <Button
          variant="contained"
          onClick={sendTestNotification}
          disabled={loading || !message || (selectedType === 'user' && !userId)}
          fullWidth
        >
          {loading ? 'Sending...' : 'Send Test Notification'}
        </Button>

        {result && (
          <Alert severity={result.includes('✅') ? 'success' : 'error'}>
            {result}
          </Alert>
        )}

        <Box sx={{ mt: 3, p: 2, bgcolor: 'background.neutral', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Current User Info:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ID: {user?.id || 'Not available'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Roles: {user?.authoritySet?.join(', ') || 'No roles'}
          </Typography>
        </Box>

        <Box sx={{ mt: 2, p: 2, bgcolor: 'background.neutral', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Available Test Endpoints:
          </Typography>
          {testTypes.map((type) => (
            <Typography key={type.value} variant="body2" color="text.secondary">
              • {type.label}: {type.endpoint}
            </Typography>
          ))}
        </Box>
      </Stack>
    </Card>
  );
} 