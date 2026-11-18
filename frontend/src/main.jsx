import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Navbar from './component/Navbar.jsx'
import Herosection from './component/Herosection.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar/>
    <Herosection/>
  </StrictMode>,
)
