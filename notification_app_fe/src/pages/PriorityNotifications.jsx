import { useState, useEffect } from "react";
import { getTopNotifications } from "../stage1.js";
import NotificationCard from "../components/NotificationCard.jsx";
import { Log } from "../../../logging_middleware/log.js";
import { TOKEN } from "../token.js";

function getStoredReadIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem('readNotifications') || '[]'));
  } catch {
    return new Set();
  }
}

export default function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState(null);
  const [readIds, setReadIds]             = useState(getStoredReadIds);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        await Log('frontend', 'info', 'page', 'PriorityNotifications: loading top 10');
        const data = await getTopNotifications(TOKEN);
        setNotifications(data);
      } catch (err) {
        await Log('frontend', 'error', 'page', `PriorityNotifications load failed: ${err.message}`);
        setError('Failed to load notifications. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const markRead = (id) => {
    setReadIds(prev => {
      const updated = new Set(prev);
      updated.add(id);
      localStorage.setItem('readNotifications', JSON.stringify([...updated]));
      return updated;
    });
  };

  return (
    <main className="page">
      <div className="page-header">
        <h1>Priority Notifications</h1>
        <p className="subtitle">Top 10 · Placement → Result → Event · Newest first</p>
      </div>

      {loading && <p className="status-msg">Loading...</p>}
      {error   && <p className="status-msg error">{error}</p>}

      {!loading && !error && notifications.length === 0 && (
        <p className="status-msg">No notifications found.</p>
      )}

      <div className="notif-list">
        {notifications.map(n => (
          <NotificationCard
            key={n.ID}
            notification={n}
            isRead={readIds.has(n.ID)}
            onRead={markRead}
          />
        ))}
      </div>
    </main>
  );
}
