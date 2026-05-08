export function getPriorityWeight(type) {
  const weights = {
    Placement: 3,
    Result: 2,
    Event: 1,
  }

  return weights[type] || 0
}

function getTimestampValue(notification) {
  const value =
    notification.timestamp ||
    notification.Timestamp ||
    notification.createdAt ||
    notification.created_at ||
    notification.date ||
    notification.time

  const parsed = new Date(String(value).replace(' ', 'T')).getTime()
  return Number.isNaN(parsed) ? 0 : parsed
}

export function sortNotifications(notifications) {
  return [...notifications].sort((first, second) => {
    const priorityDiff =
      getPriorityWeight(second.type || second.notification_type) -
      getPriorityWeight(first.type || first.notification_type)

    if (priorityDiff !== 0) {
      return priorityDiff
    }

    return getTimestampValue(second) - getTimestampValue(first)
  })
}

export function getTopNotifications(notifications, limit) {
  return sortNotifications(notifications).slice(0, limit)
}
