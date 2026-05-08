import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from '@mui/material'
import ErrorState from '../components/ErrorState'
import FilterBar from '../components/FilterBar'
import NotificationCard from '../components/NotificationCard'
import { fetchNotifications } from '../services/notificationService'
import { Log } from '../utils/logger'
import { getTopNotifications } from '../utils/priorityUtils'

const PRIORITY_PAGE_SIZE = 10
const PRIORITY_FETCH_PAGES = 2
const VIEWED_STORAGE_KEY = 'campus-notification-viewed-ids'

function readViewedIds() {
  try {
    return JSON.parse(localStorage.getItem(VIEWED_STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([])
  const [notificationType, setNotificationType] = useState('')
  const [topLimit, setTopLimit] = useState(10)
  const [viewedIds, setViewedIds] = useState(readViewedIds)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Priority notifications page loaded')
  }, [])

  useEffect(() => {
    let active = true

    async function loadPriorityNotifications() {
      setLoading(true)
      setError(null)

      try {
        const results = await Promise.all(
          Array.from({ length: PRIORITY_FETCH_PAGES }, (_item, index) =>
            fetchNotifications({
              limit: PRIORITY_PAGE_SIZE,
              page: index + 1,
              notificationType,
            }),
          ),
        )

        if (!active) {
          return
        }

        const notificationMap = new Map()
        results
          .flatMap((result) => result.notifications)
          .forEach((notification) => {
            notificationMap.set(notification.id, notification)
          })

        setNotifications([...notificationMap.values()])
        await Log('frontend', 'info', 'page', 'Priority notifications rendered successfully')
      } catch (requestError) {
        if (!active) {
          return
        }

        setNotifications([])
        setError(requestError)
        await Log('frontend', 'error', 'page', requestError.message)
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadPriorityNotifications()

    return () => {
      active = false
    }
  }, [notificationType, reloadKey])

  const priorityNotifications = useMemo(
    () => getTopNotifications(notifications, topLimit),
    [notifications, topLimit],
  )

  const viewedSet = useMemo(() => new Set(viewedIds), [viewedIds])

  const handleTypeChange = (value) => {
    setNotificationType(value)
    Log('frontend', 'info', 'state', `Priority page filter state updated to ${value || 'All'}`)
  }

  const handleTopLimitChange = (value) => {
    setTopLimit(value)
    Log('frontend', 'info', 'state', `Priority top limit state updated to ${value}`)
  }

  const handleMarkViewed = useCallback((notificationId) => {
    setViewedIds((currentIds) => {
      if (currentIds.includes(notificationId)) {
        return currentIds
      }

      const nextIds = [...currentIds, notificationId]
      localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify(nextIds))
      Log('frontend', 'info', 'state', `Priority notification marked viewed: ${notificationId}`)
      return nextIds
    })
  }, [])

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 1 }}>
          Priority Notifications
        </Typography>
        <Typography color="text.secondary">
          Placement updates rank highest, followed by results and events.
        </Typography>
      </Box>

      <FilterBar
        notificationType={notificationType}
        onNotificationTypeChange={handleTypeChange}
        topLimit={topLimit}
        onTopLimitChange={handleTopLimitChange}
        showTopLimit
      />

      {error ? <ErrorState error={error} onRetry={() => setReloadKey((key) => key + 1)} /> : null}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : priorityNotifications.length === 0 && !error ? (
        <Alert severity="info">No priority notifications match the selected filter.</Alert>
      ) : (
        <Grid container spacing={2.5}>
          {priorityNotifications.map((notification) => (
            <Grid key={notification.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <NotificationCard
                notification={notification}
                viewed={viewedSet.has(notification.id)}
                onMarkViewed={handleMarkViewed}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default PriorityNotifications
