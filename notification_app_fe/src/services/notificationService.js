import axios from 'axios'
import { Log } from '../utils/logger'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://4.224.186.213/evaluation-service'

const TOKEN = import.meta.env.VITE_EVALUATION_TOKEN

const notificationApi = axios.create({
  baseURL: API_BASE_URL,
})

class NotificationApiError extends Error {
  constructor(message, { status, code, cause }) {
    super(message, { cause })
    this.name = 'NotificationApiError'
    this.status = status
    this.code = code
  }
}

notificationApi.interceptors.request.use((config) => {
  if (TOKEN) {
    config.headers.Authorization = `Bearer ${TOKEN}`
  }

  return config
})

function normalizeNotification(notification, index) {
  const type =
    notification.type ||
    notification.Type ||
    notification.notification_type ||
    notification.NotificationType ||
    notification.category ||
    'Event'

  const message =
    notification.message ||
    notification.Message ||
    notification.description ||
    notification.title ||
    'Notification update'

  const timestamp =
    notification.timestamp ||
    notification.Timestamp ||
    notification.createdAt ||
    notification.created_at ||
    notification.date ||
    notification.time ||
    ''

  return {
    ...notification,
    id:
      notification.id ||
      notification.ID ||
      notification._id ||
      notification.notification_id ||
      `${type}-${timestamp}-${index}`,
    type,
    message,
    timestamp,
  }
}

function extractNotifications(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.notifications)) {
    return payload.notifications
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.data?.notifications)) {
    return payload.data.notifications
  }

  return []
}

export async function fetchNotifications({ limit = 10, page = 1, notificationType = '' }) {
  await Log('frontend', 'info', 'api', `Requesting notifications page ${page}`)

  if (!TOKEN) {
    await Log('frontend', 'fatal', 'api', 'Missing evaluation API token')
    throw new NotificationApiError('Missing API token. Please configure VITE_EVALUATION_TOKEN.', {
      code: 'MISSING_TOKEN',
    })
  }

  try {
    const params = {
      limit,
      page,
    }

    if (notificationType) {
      params.notification_type = notificationType
    }

    const response = await notificationApi.get('/notifications', { params })
    const notifications = extractNotifications(response.data).map(normalizeNotification)

    await Log('frontend', 'info', 'api', `Fetched ${notifications.length} notifications`)

    return {
      notifications,
      total:
        response.data?.total ||
        response.data?.totalCount ||
        response.data?.data?.total ||
        null,
      hasMore: notifications.length === limit,
    }
  } catch (error) {
    const status = error.response?.status
    const detail = status ? `Status ${status}` : error.message

    await Log('frontend', 'error', 'api', `Notification request failed: ${detail}`)

    if (status === 401 || status === 403) {
      throw new NotificationApiError('Authentication failed. Please verify the provided access token.', {
        status,
        code: 'AUTH_FAILED',
        cause: error,
      })
    }

    throw new NotificationApiError('Unable to load notifications. Please try again later.', {
      status,
      code: 'REQUEST_FAILED',
      cause: error,
    })
  }
}
