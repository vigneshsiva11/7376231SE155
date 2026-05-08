import { Box, Pagination } from '@mui/material'
import { Log } from '../utils/logger'

function PaginationControls({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const handleChange = (_event, value) => {
    onPageChange(value)
    Log('frontend', 'info', 'component', `Pagination changed to page ${value}`)
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Pagination
        count={totalPages}
        page={page}
        color="primary"
        onChange={handleChange}
        siblingCount={1}
        boundaryCount={1}
      />
    </Box>
  )
}

export default PaginationControls
