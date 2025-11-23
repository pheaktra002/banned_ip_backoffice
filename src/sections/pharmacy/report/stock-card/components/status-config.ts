export interface StatusConfig {
    color: 'error' | 'warning' | 'info' | 'success';
    bgColor: string;
    icon: string;
}

export const STATUS_CONFIG: Record<string, StatusConfig> = {
    'Out of Stock': {
        color: 'error',
        bgColor: '#FEEFEF',
        icon: 'mdi:alert-circle',
    },
    'Low Stock': {
        color: 'warning',
        bgColor: '#FFF4E5',
        icon: 'mdi:alert',
    },
    'Has Expired Stock': {
        color: 'info',
        bgColor: '#E8F5FE',
        icon: 'mdi:information',
    },
    OK: {
        color: 'success',
        bgColor: '#E8F7EF',
        icon: 'mdi:check-circle',
    },
}; 