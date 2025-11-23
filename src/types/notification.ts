// Backend notification types matching NotificationMessageDTO structure

export enum NotificationType {
  // Patient Reminder
  PATIENT_REMINDER_REQUESTED = 'PATIENT_REMINDER_REQUESTED',

  // Stock Management
  STOCK_ADJUSTMENT_REQUESTED = 'STOCK_ADJUSTMENT_REQUESTED',
  STOCK_LOW_INVENTORY = 'STOCK_LOW_INVENTORY',

  // Pharmacy
  PRESCRIPTION_CREATED = 'PRESCRIPTION_CREATED',
  PRESCRIPTION_DISPENSED = 'PRESCRIPTION_DISPENSED',

  // Medical
  VITAL_SIGNS_ADDED = 'VITAL_SIGNS_ADDED',
  VISIT_READY_FOR_DOCTOR = 'VISIT_READY_FOR_DOCTOR',
  VISIT_MARKED_AS_TREATED = 'VISIT_MARKED_AS_TREATED',
  VISIT_CHECKED_OUT = 'VISIT_CHECKED_OUT',

  // General System
  SYSTEM_MAINTENANCE = 'SYSTEM_MAINTENANCE',
  GENERAL_ALERT = 'GENERAL_ALERT',
}

export enum NotificationPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

// Backend notification message DTO structure
export interface NotificationMessageDTO {
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  data: Record<string, any>;
  timestamp: string;
  targetRole?: string;
  targetUserId?: string | number;
}

// Frontend notification structure (extends backend DTO)
export interface INotification extends NotificationMessageDTO {
  id: string;
  isUnRead: boolean;
  category?: string;
  avatarUrl?: string | null;
  createdAt: Date;
  // Additional frontend-only fields
  content?: string;
  // Additional fields from WebSocket response
  referenceId?: string | number;
  senderUserId?: string | number;
  targetUserId?: string | number;
  notificationType?: string;
}

// Notification subscription topics
export const NOTIFICATION_TOPICS = {
  ROLE_PHARMACIST: '/topic/role/ROLE_PHARMACIST',
  ROLE_DOCTOR: '/topic/role/ROLE_DOCTOR',
  ROLE_ADMIN: '/topic/role/ROLE_ADMIN',
  ROLE_RECEPTIONIST: '/topic/role/ROLE_RECEPTIONIST',
  ROLE_NURSE: '/topic/role/ROLE_NURSE',
  ROLE_CASHIER: '/topic/role/ROLE_CASHIER',
  ROLE_LAPTECH: '/topic/role/ROLE_LABTECH',
  BROADCAST: '/topic/notifications',
  USER_SPECIFIC: (userId: string) => `/topic/user/${userId}`,
} as const;

// Helper function to get priority color
export const getPriorityColor = (priority: NotificationPriority) => {
  switch (priority) {
    case NotificationPriority.LOW:
      return 'default';
    case NotificationPriority.MEDIUM:
      return 'info';
    case NotificationPriority.HIGH:
      return 'warning';
    case NotificationPriority.URGENT:
      return 'error';
    default:
      return 'default';
  }
};

// Helper function to get notification icon by type
export const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case NotificationType.PATIENT_REMINDER_REQUESTED:
      return 'calendar';
    case NotificationType.STOCK_ADJUSTMENT_REQUESTED:
    case NotificationType.STOCK_LOW_INVENTORY:
      return 'package';
    case NotificationType.PRESCRIPTION_CREATED:
    case NotificationType.PRESCRIPTION_DISPENSED:
      return 'medical-bag';
    case NotificationType.VITAL_SIGNS_ADDED:
      return 'activity';
    case NotificationType.VISIT_READY_FOR_DOCTOR:
    case NotificationType.VISIT_MARKED_AS_TREATED:
    case NotificationType.VISIT_CHECKED_OUT:
      return 'user-check';
    case NotificationType.SYSTEM_MAINTENANCE:
      return 'settings';
    case NotificationType.GENERAL_ALERT:
      return 'alert-triangle';
    default:
      return 'bell';
  }
}; 