import { Card, CardContent, Chip, Typography } from '@mui/material'
import { Log } from '../utils/logger'

const chipColors = {
  Placement: 'success',
  Result: 'info',
  Event: 'warning',
}

function formatTimestamp(timestamp) {
  if (!timestamp) {
    return 'Time unavailable'
  }

  const date = new Date(String(timestamp).replace(' ', 'T'))

  if (Number.isNaN(date.getTime())) {
    return timestamp
  }

  return date.toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function NotificationCard({ notification, viewed, onMarkViewed }) {
  const handleClick = () => {
    onMarkViewed(notification.id)
    Log('frontend', 'info', 'component', `Notification clicked: ${notification.id}`)
  }

  return (
    <Card
      component="article"
      onClick={handleClick}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          handleClick()
        }
      }}
      sx={{
        height: '100%',
        cursor: 'pointer',
        border: '1px solid',
        borderColor: viewed ? 'divider' : 'primary.main',
        backgroundColor: viewed ? 'background.paper' : 'rgba(25, 118, 210, 0.06)',
        opacity: viewed ? 0.68 : 1,
        transition: 'border-color 160ms ease, box-shadow 160ms ease, opacity 160ms ease',
        '&:hover': {
          boxShadow: 3,
          opacity: 1,
        },
        '&:focus-visible': {
          outline: '3px solid rgba(25, 118, 210, 0.35)',
          outlineOffset: 2,
        },
      }}
    >
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Chip
          color={chipColors[notification.type] || 'default'}
          label={notification.type}
          size="small"
          sx={{ alignSelf: 'flex-start', fontWeight: 700 }}
        />

        <Typography variant="body1" sx={{ fontWeight: viewed ? 500 : 700 }}>
          {notification.message}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {formatTimestamp(notification.timestamp)}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default NotificationCard
