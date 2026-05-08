import { Alert, AlertTitle, Button, Stack, Typography } from '@mui/material'
import { Log } from '../utils/logger'

function ErrorState({ error, onRetry }) {
  const isUnauthorized =
    error?.status === 401 ||
    error?.status === 403 ||
    error?.code === 'AUTH_FAILED'

  return (
    <Alert
      severity={isUnauthorized ? 'warning' : 'error'}
      sx={{ mb: 3 }}
      action={
        onRetry ? (
          <Button
            color="inherit"
            size="small"
            onClick={() => {
              Log('frontend', 'info', 'component', 'Retry button clicked after API error')
              onRetry()
            }}
          >
            Retry
          </Button>
        ) : null
      }
    >
      <AlertTitle>{isUnauthorized ? 'Authorization required' : 'Unable to load data'}</AlertTitle>
      <Stack spacing={0.5}>
        <Typography variant="body2">
          {error?.message || 'The notification service is not available right now.'}
        </Typography>
        {isUnauthorized ? (
          <Typography variant="body2">
            The access token may be expired or invalid. Add a fresh token in the local environment file and restart the dev server.
          </Typography>
        ) : null}
      </Stack>
    </Alert>
  )
}

export default ErrorState
