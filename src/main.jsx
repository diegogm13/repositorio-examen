import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Mundo from './pages/Mundo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Mundo/>
    
  </StrictMode>,
)
