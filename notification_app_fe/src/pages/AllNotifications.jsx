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
import PaginationControls from '../components/PaginationControls'
import { fetchNotifications } from '../services/notificationService'
import { Log } from '../utils/logger'

const PAGE_SIZE = 10
const VIEWED_STORAGE_KEY = 'campus-notification-viewed-ids'

function readViewedIds() {
  try {
    return JSON.parse(localStorage.getItem(VIEWED_STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function AllNotifications() {
  const [notifications, setNotifications] = useState([])
  const [notificationType, setNotificationType] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [viewedIds, setViewedIds] = useState(readViewedIds)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    Log('frontend', 'info', 'page', 'All notifications page loaded')
  }, [])

  useEffect(() => {
    let active = true

    async function loadNotifications() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchNotifications({
          limit: PAGE_SIZE,
          page,
          notificationType,
        })

        if (!active) {
          return
        }

        setNotifications(result.notifications)
        setTotalPages(
          result.total
            ? Math.max(1, Math.ceil(result.total / PAGE_SIZE))
            : Math.max(1, result.hasMore ? page + 1 : page),
        )
        await Log('frontend', 'info', 'page', 'All notifications rendered successfully')
      } catch (requestError) {
        if (!active) {
          return
        }

        setNotifications([])
        setTotalPages(1)
        setError(requestError)
        await Log('frontend', 'error', 'page', requestError.message)
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadNotifications()

    return () => {
      active = false
    }
  }, [notificationType, page, reloadKey])

  const viewedSet = useMemo(() => new Set(viewedIds), [viewedIds])

  const handleTypeChange = (value) => {
    setNotificationType(value)
    setPage(1)
    Log('frontend', 'info', 'state', `All page filter state updated to ${value || 'All'}`)
  }

  const handlePageChange = (value) => {
    setPage(value)
    Log('frontend', 'info', 'state', `All page pagination state updated to ${value}`)
  }

  const handleMarkViewed = useCallback((notificationId) => {
    setViewedIds((currentIds) => {
      if (currentIds.includes(notificationId)) {
        return currentIds
      }

      const nextIds = [...currentIds, notificationId]
      localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify(nextIds))
      Log('frontend', 'info', 'state', `Notification marked viewed: ${notificationId}`)
      return nextIds
    })
  }, [])

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 1 }}>
          All Notifications
        </Typography>
        <Typography color="text.secondary">
          Track placement, result, and event updates from one responsive view.
        </Typography>
      </Box>

      <FilterBar
        notificationType={notificationType}
        onNotificationTypeChange={handleTypeChange}
      />

      {error ? <ErrorState error={error} onRetry={() => setReloadKey((key) => key + 1)} /> : null}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 && !error ? (
        <Alert severity="info">No notifications found for the selected filter.</Alert>
      ) : (
        <>
          <Grid container spacing={2.5}>
            {notifications.map((notification) => (
              <Grid key={notification.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <NotificationCard
                  notification={notification}
                  viewed={viewedSet.has(notification.id)}
                  onMarkViewed={handleMarkViewed}
                />
              </Grid>
            ))}
          </Grid>

          <PaginationControls
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </Container>
  )
}

export default AllNotifications
