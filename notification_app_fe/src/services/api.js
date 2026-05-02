import { Log } from '../../../logging_middleware/log.js';

const BASE_URL = "http://20.207.122.201/evaluation-service/notifications";

export async function fetchNotificationsWithParams(token, { limit, page, notification_type } = {}) {
  const params = new URLSearchParams();
  if (limit)             params.set('limit', limit);
  if (page)              params.set('page', page);
  if (notification_type) params.set('notification_type', notification_type);

  const url = `${BASE_URL}${params.toString() ? '?' + params : ''}`;
  await Log('frontend', 'info', 'api', `GET /notifications?${params}`);

  let response;
  try {
    response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (err) {
    await Log('frontend', 'error', 'api', `network failure on GET /notifications: ${err.message}`);
    throw err;
  }

  if (!response.ok) {
    await Log('frontend', 'error', 'api', `GET /notifications failed HTTP ${response.status}`);
    throw new Error(`HTTP ${response.status}`);
  }

  const { notifications } = await response.json();
  await Log('frontend', 'info', 'api', `fetched ${notifications.length} notifications`);
  return notifications;
}
