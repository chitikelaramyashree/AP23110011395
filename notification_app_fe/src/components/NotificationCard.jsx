export default function NotificationCard({ notification, isRead, onRead }) {
  return (
    <div
      className={`notif-card ${isRead ? 'read' : 'unread'}`}
      onClick={() => onRead(notification.ID)}
    >
      <span className={`notif-type type-${notification.Type?.toLowerCase()}`}>
        {notification.Type}
      </span>
      <p className="notif-message">{notification.Message}</p>
      <time className="notif-time">
        {new Date(notification.Timestamp).toLocaleString()}
      </time>
    </div>
  );
}
