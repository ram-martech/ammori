import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/rozha-one/400.css'
import '@fontsource/noto-serif/400.css'
import '@fontsource/noto-serif/400-italic.css'
import '@fontsource/noto-serif/700.css'
import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans/600.css'
import '@fontsource/noto-sans/700.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-tamil/400.css'
import '@fontsource/noto-sans-kannada/400.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-malayalam/400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
