import { useNotifications } from '../context/NotificationContext';

const NotificationBanner = () => {
  const { notifications, clearNotifications } = useNotifications();

  if (!notifications.length) return null;

  return (
    <div className="notification-banner">
      <div>
        <strong>New notifications:</strong> {notifications.length}
      </div>
      <button type="button" onClick={clearNotifications}>Clear</button>
    </div>
  );
};

export default NotificationBanner;
