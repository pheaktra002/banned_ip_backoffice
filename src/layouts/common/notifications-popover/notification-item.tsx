import { useBoolean } from 'src/hooks/use-boolean';

import MyModal from 'src/components/customize/my-modal';

import {
  INotification,
  NotificationType
} from 'src/types/notification';

import {
  NotificationWrapper,
  PatientReminderDialog,
  StockAdjustmentRequestModal
} from './components';


// ----------------------------------------------------------------------

type NotificationItemProps = {
  notification: INotification;
  onClose: VoidFunction;
};

export default function NotificationItem({ notification, onClose }: NotificationItemProps) {
  const isModalOpen = useBoolean();
  const isInfoDialogOpen = useBoolean();

  // Safe access to adjustment data with null checks
  const adjustmentHeader = notification.data?.adjustment?.stockAdjustment;

  // Get the notification type from the correct property
  const notificationType = notification.notificationType || notification.type;

  const handleClick = () => {
    // Handle different notification types
    if (notificationType === NotificationType.STOCK_ADJUSTMENT_REQUESTED) {
      isModalOpen.onTrue();
    } else if (notificationType === NotificationType.PATIENT_REMINDER_REQUESTED) {
      isInfoDialogOpen.onTrue();
    }
  };

  const handleApprovalAction = () => {
    isModalOpen.onFalse();
  };

  // Determine if this notification is clickable
  const isClickable = notificationType === NotificationType.STOCK_ADJUSTMENT_REQUESTED ||
    notificationType === NotificationType.PATIENT_REMINDER_REQUESTED;

  return (
    <>
      <NotificationWrapper
        notification={notification}
        adjustmentHeader={adjustmentHeader}
        isClickable={isClickable}
        onClick={handleClick}
      />

      {/* Stock Adjustment Modal */}
      <MyModal
        hookBoolean={isModalOpen}
        formName="Stock Adjustment Approval"
        width='md'
      >
        <StockAdjustmentRequestModal
          notification={notification}
          onClose={isModalOpen.onFalse}
          onApprovalAction={handleApprovalAction}
        />
      </MyModal>

      {/* Patient Reminder Info Dialog */}
      <PatientReminderDialog
        notification={notification}
        open={isInfoDialogOpen.value}
        onClose={isInfoDialogOpen.onFalse}
      />
    </>
  );
}
