import { Log } from '../../logging_middleware/log.js';

const NOTIFICATIONS_URL = 'http://20.207.122.201/evaluation-service/notifications';

const TYPE_PRIORITY = {
  Placement: 1,
  Result: 2,
  Event: 3,
};


async function fetchNotifications(token) {
  Log('frontend', 'info', 'api', 'Fetching notifications');

  let response;

  try {
    response = await fetch(NOTIFICATIONS_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (err) {
    Log('frontend', 'error', 'api', err.message);
    throw err;
  }

  if (!response || !response.ok) {
    Log('frontend', 'error', 'api', `HTTP ${response?.status}`);
    throw new Error('API failed');
  }

  const data = await response.json();
  const notifications = data.notifications || [];

  Log('frontend', 'info', 'api', `Fetched ${notifications.length} notifications`);

  return notifications;
}

function sortNotifications(notifications) {
  Log('frontend', 'debug', 'state', 'Sorting notifications');

  return [...notifications].sort((a, b) => {
    const pA = TYPE_PRIORITY[a.Type] ?? 99;
    const pB = TYPE_PRIORITY[b.Type] ?? 99;

    if (pA !== pB) return pA - pB;

    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });
}

export async function getTopNotifications(token) {
  Log('frontend', 'info', 'page', 'Building priority inbox');

  const notifications = await fetchNotifications(token);

  if (!notifications.length) {
    Log('frontend', 'warn', 'state', 'No notifications');
    return [];
  }

  const sorted = sortNotifications(notifications);

  return sorted.slice(0, 10);
}