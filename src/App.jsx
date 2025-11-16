// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Container, Stack } from '@mui/material';
import './App.css'
import { Button } from '@mui/material'
import MuiButton from './components/ui/MuiButton'

function App() {

  return (
    
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <MuiButton size="normal">Choisir votre formation</MuiButton>
        <MuiButton size="small">Choisir votre formation</MuiButton>
        <MuiButton size="normal" disabled>
          Choisir votre formation
        </MuiButton>
        <MuiButton size="small" disabled>
          Choisir votre formation
        </MuiButton>
      </Stack>
    </Container>
  )
}

export default App
