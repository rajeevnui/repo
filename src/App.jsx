
import React from 'react'
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Typography, Link } from '@mui/material'
import ProfilePage from './components/ProfilePage.jsx'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    background: { default: '#D8F0FD' }
  },
  shape: { borderRadius: 16 }
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Profiles
          </Typography>
         
          <ProfilePage />
          <Box sx={{ mt: 4, textAlign: 'center' }}>
          
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  )
}
