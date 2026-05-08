import { useEffect } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from '@mui/material'
import { Log } from '../utils/logger'

function Navbar() {
  const location = useLocation()

  useEffect(() => {
    Log('frontend', 'info', 'component', `Navigation changed to ${location.pathname}`)
  }, [location.pathname])

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            gap: { xs: 1, sm: 2 },
            py: 1,
            minHeight: { xs: 56, sm: 64 },
          }}
        >
          <Typography
            variant="subtitle1"
            component="div"
            sx={{
              flexGrow: 0,
              minWidth: 0,
              fontWeight: 800,
              letterSpacing: 0,
              fontSize: { xs: '1rem', sm: '1.25rem' },
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Campus Notifications
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Campus
            </Box>
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: { xs: 0.5, sm: 1 },
              flexShrink: 0,
              ml: { xs: 0, sm: 'auto' },
            }}
          >
            <Button
              color="inherit"
              component={RouterLink}
              to="/"
              variant={location.pathname === '/' ? 'outlined' : 'text'}
              onClick={() => Log('frontend', 'info', 'component', 'All notifications nav clicked')}
              sx={{
                borderColor: 'rgba(255,255,255,0.7)',
                minWidth: { xs: 48, sm: 64 },
                px: { xs: 1, sm: 2 },
              }}
            >
              All
            </Button>
            <Button
              color="inherit"
              component={RouterLink}
              to="/priority"
              variant={location.pathname === '/priority' ? 'outlined' : 'text'}
              onClick={() => Log('frontend', 'info', 'component', 'Priority notifications nav clicked')}
              sx={{
                borderColor: 'rgba(255,255,255,0.7)',
                minWidth: { xs: 70, sm: 88 },
                px: { xs: 1, sm: 2 },
              }}
            >
              Priority
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar
