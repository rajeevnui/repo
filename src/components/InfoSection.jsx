
import React from 'react'
import { Box, Typography, Grid2 as Grid, Chip, Stack } from '@mui/material'

export default function InfoSection({ title, items }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>{title}</Typography>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 6 }}>
            <Typography variant="body2" color="text.secondary">{item.label}</Typography>
            {Array.isArray(item.value) ? (
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                {item.value.map((v) => <Chip key={v} label={v} />)}
              </Stack>
            ) : (
              <Typography variant="subtitle2">{item.value}</Typography>
            )}
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
