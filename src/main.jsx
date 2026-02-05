import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// this is mandatory. configuration for react router dom
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
