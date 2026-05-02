import { useState, useEffect, useCallback } from "react";
import { fetchNotificationsWithParams } from "../services/api.js";
import NotificationCard from "../components/NotificationCard.jsx";
import { Log } from "../../../logging_middleware/log.js";
import { TOKEN } from "../token.js";

const LIMIT = 10;
const TYPES = ['All', 'Placement', 'Result', 'Event'];

function getStoredReadIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem('readNotifications') || '[]'));
  } catch {
    return new Set();
  }
}

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState(null);
  const [filter, setFilter]               = useState('All');
  const [page, setPage]                   = useState(1);
  const [readIds, setReadIds]             = useState(getStoredReadIds);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await Log('frontend', 'info', 'page', `AllNotifications: page=${page} type=${filter}`);
      const data = await fetchNotificationsWithParams(TOKEN, {
        limit: LIMIT,
        page,
        ...(filter !== 'All' && { notification_type: filter }),
      });
      setNotifications(data);
    } catch (err) {
      await Log('frontend', 'error', 'page', `AllNotifications load failed: ${err.message}`);
      setError('Failed to load notifications. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filter, page]);

  useEffect(() => { load(); }, [load]);

  const markRead = (id) => {
    setReadIds(prev => {
      const updated = new Set(prev);
      updated.add(id);
      localStorage.setItem('readNotifications', JSON.stringify([...updated]));
      return updated;
    });
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
    setPage(1);
  };

  return (
    <main className="page">
      <div className="page-header">
        <h1>All Notifications</h1>
        <select className="filter-select" value={filter} onChange={handleFilterChange}>
          {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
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

      {!loading && (
        <div className="pagination">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>← Prev</button>
          <span>Page {page}</span>
          <button onClick={() => setPage(p => p + 1)} disabled={notifications.length < LIMIT}>Next →</button>
        </div>
      )}
    </main>
  );
}
