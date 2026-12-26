import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts (OFL). Mona Sans has weight and width axes; Instrument Serif is only for accent words.
import '@fontsource-variable/mona-sans/standard.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource-variable/geist-mono/wght.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
