import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'
import { Log } from '../utils/logger'

const notificationTypes = ['', 'Placement', 'Result', 'Event']
const topLimits = [10, 15, 20]

function FilterBar({
  notificationType,
  onNotificationTypeChange,
  topLimit,
  onTopLimitChange,
  showTopLimit = false,
}) {
  const handleTypeChange = (event) => {
    const value = event.target.value
    onNotificationTypeChange(value)
    Log('frontend', 'info', 'component', `Notification type filter changed to ${value || 'All'}`)
  }

  const handleTopLimitChange = (event) => {
    const value = Number(event.target.value)
    onTopLimitChange(value)
    Log('frontend', 'info', 'component', `Priority top limit changed to ${value}`)
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: showTopLimit ? '1fr 180px' : 'minmax(220px, 320px)',
        },
        gap: 2,
        alignItems: 'center',
        mb: 3,
      }}
    >
      <FormControl fullWidth>
        <InputLabel id="notification-type-label">Type</InputLabel>
        <Select
          labelId="notification-type-label"
          value={notificationType}
          label="Type"
          onChange={handleTypeChange}
        >
          {notificationTypes.map((type) => (
            <MenuItem key={type || 'All'} value={type}>
              {type || 'All notifications'}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {showTopLimit ? (
        <FormControl fullWidth>
          <InputLabel id="top-limit-label">Top</InputLabel>
          <Select
            labelId="top-limit-label"
            value={topLimit}
            label="Top"
            onChange={handleTopLimitChange}
          >
            {topLimits.map((limit) => (
              <MenuItem key={limit} value={limit}>
                Top {limit}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ) : null}
    </Box>
  )
}

export default FilterBar
