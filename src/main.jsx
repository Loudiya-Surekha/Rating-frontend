import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Bootstrap CSS + JS bundle (Popper included — needed for navbar toggler, dropdowns, etc.)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Bootstrap Icons (used across the app: bi-star-fill, bi-shop, etc.)
import 'bootstrap-icons/font/bootstrap-icons.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)