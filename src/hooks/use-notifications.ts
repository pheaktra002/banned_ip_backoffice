import { useRef, useState, useEffect, useCallback } from 'react';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { useAuthContext } from 'src/auth/hooks';
import { useWebSocket } from 'src/providers/web-socket-provider';

import {
  INotification,
  NOTIFICATION_TOPICS,
  NotificationMessageDTO
} from 'src/types/notification';

// Hook for managing real-time notifications
export function useNotifications() {
  const { subscribe, connected } = useWebSocket();
  const { user } = useAuthContext();

  const [notifications, setNotifications] = useState<INotification[]>([]);

  // Use SWR to fetch notifications data
  const {
    data: notificationsResponse,
    error: swrError,
    isLoading: isLoadingInitial,
    mutate
  } = useGetSWR(
    user?.id ? endpoints.notifications.getUserNotifications(user.id) : null
  );

  // Use ref to track if we've already processed the initial data
  const processedInitialDataRef = useRef<boolean>(false);

  // Convert backend notification to frontend format
  const convertToNotification = useCallback((dto: NotificationMessageDTO): INotification => ({
    ...dto,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    isUnRead: true,
    createdAt: new Date(dto.timestamp),
    category: dto.targetRole ? dto.targetRole.replace('ROLE_', '') : 'General',
    content: dto.message,
    avatarUrl: null, // Can be enhanced later based on notification type
  }), []);

  // Convert backend persistent notification to frontend format - stable reference
  const convertPersistentNotification = useCallback((persistentNotification: any): INotification => {
    // Handle NotificationWithAdjustmentResponse structure
    const notification = persistentNotification.notification || persistentNotification;
    const { adjustment } = persistentNotification;

    return {
      ...notification,
      id: notification.id?.toString() || `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      isUnRead: !notification.read, // Assuming backend uses 'read' field
      createdAt: new Date(notification.createdAt || notification.timestamp),
      category: notification.targetRole ? notification.targetRole.replace('ROLE_', '') : 'General',
      content: notification.message,
      avatarUrl: null,
      type: notification.type,
      priority: notification.priority,
      title: notification.title,
      message: notification.message,
      data: {
        ...notification.data,
        adjustment // Include adjustment data if available
      },
      timestamp: notification.createdAt || notification.timestamp,
    };
  }, []);

  // Process notifications from SWR data (initial and when mutated)
  useEffect(() => {
    if (notificationsResponse?.success && notificationsResponse?.data) {
      const processedNotifications = notificationsResponse.data.map(convertPersistentNotification);
      setNotifications(processedNotifications);
      processedInitialDataRef.current = true;
    }
  }, [notificationsResponse, convertPersistentNotification]);

  // Reset state when user changes
  useEffect(() => {
    if (user?.id) {
      // User changed, reset processed flag so data gets reprocessed
      processedInitialDataRef.current = false;
      setNotifications([]);
    }
  }, [user?.id]);

  // Add new notification (from WebSocket)
  const addNotification = useCallback((data: any) => {
    // Handle complex WebSocket message structure with notification and adjustment data
    let notification: INotification;

    if (data.notification) {
      // This is the new complex format with notification and adjustment data
      const { notification: notificationData, adjustment } = data;

      notification = {
        ...notificationData,
        id: notificationData.id?.source || notificationData.id?.toString() || `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        isUnRead: true, // New notifications are always unread
        createdAt: new Date(notificationData.createdAt || notificationData.timestamp),
        category: notificationData.targetRole ? notificationData.targetRole.replace('ROLE_', '') : 'General',
        content: notificationData.message,
        avatarUrl: null,
        type: notificationData.notificationType,
        priority: notificationData.priority,
        title: notificationData.title,
        message: notificationData.message,
        data: {
          ...notificationData.data,
          adjustment // Include adjustment data if available
        },
        timestamp: notificationData.createdAt || notificationData.timestamp,
        referenceId: notificationData.referenceId?.source || notificationData.referenceId,
        senderUserId: notificationData.senderUserId?.source || notificationData.senderUserId,
        targetUserId: notificationData.targetUserId,
      };
    } else {
      // Fallback to old format (NotificationMessageDTO)
      notification = convertToNotification(data);
    }

    // Avoid duplicates by checking if notification already exists
    setNotifications(prev => {
      const exists = prev.some(n =>
        n.title === notification.title &&
        n.message === notification.message &&
        Math.abs(new Date(n.timestamp).getTime() - new Date(notification.timestamp).getTime()) < 1000
      );

      if (exists) return prev;

      return [notification, ...prev];
    });

    // Optional: Show browser notification if permission granted
    if ('Notification' in window && Notification.permission === 'granted') {
      // eslint-disable-next-line no-new
      new window.Notification(notification.title, {
        body: notification.message,
        icon: '/favicon/favicon.ico', // Adjust path as needed
      });
    }
  }, [convertToNotification]);

  // Request browser notification permission
  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  // Setup WebSocket subscriptions
  useEffect(() => {
    if (!connected || !user) {
      return () => { }; // Return empty cleanup function
    }

    const unsubscribeFunctions: (() => void)[] = [];

    try {
      // Subscribe to role-based notifications
      if (user.authoritySet && user.authoritySet.length > 0) {
        user.authoritySet.forEach((role: string) => {
          const topic = NOTIFICATION_TOPICS[role as keyof typeof NOTIFICATION_TOPICS];
          if (topic && typeof topic === 'string') {
            console.log(`Subscribing to role topic: ${topic}`);
            const unsubscribe = subscribe(topic, addNotification);
            unsubscribeFunctions.push(unsubscribe);
          }
        });
      }

      // Subscribe to user-specific notifications
      if (user.id) {
        const userTopic = NOTIFICATION_TOPICS.USER_SPECIFIC(user.id.toString());
        console.log(`Subscribing to user topic: ${userTopic}`);
        const unsubscribe = subscribe(userTopic, addNotification);
        unsubscribeFunctions.push(unsubscribe);
      }

      // Subscribe to broadcast notifications
      console.log(`Subscribing to broadcast topic: ${NOTIFICATION_TOPICS.BROADCAST}`);
      const unsubscribe = subscribe(NOTIFICATION_TOPICS.BROADCAST, addNotification);
      unsubscribeFunctions.push(unsubscribe);

    } catch (error) {
      console.error('Error setting up notification subscriptions:', error);
    }

    // Cleanup subscriptions
    return () => {
      unsubscribeFunctions.forEach(unsubscribe => {
        try {
          unsubscribe();
        } catch (cleanupError) {
          console.error('Error unsubscribing from notification topic:', cleanupError);
        }
      });
    };
  }, [connected, user, subscribe, addNotification]);

  // Initialize notification permission request
  useEffect(() => {
    requestNotificationPermission();
  }, [requestNotificationPermission]);

  return {
    notifications,
    connected,
    isLoadingInitial,
    requestNotificationPermission,
    mutate, // Expose mutate function for external use
    error: swrError, // Expose error state
  };
} 