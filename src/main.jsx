import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap the root application in a router */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
