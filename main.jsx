import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './pages/navbar.jsx'
import { BrowserRouter , Route , Routes } from 'react-router-dom'
import About from './pages/About.jsx'
import Qurollar from './pages/Qurollar.jsx'
import Malumot from './pages/Malumot.jsx'
import Registratsya from './pages/registratsya.jsx'
import Dawnload from './pages/Dawnload.jsx'
import Home from './pages/Home.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    <Navbar/>
    <Home/>
      <Routes>
       <Route path="/about" element={<About/>} />
       <Route path="/qurollar" element={<Qurollar/>} />
       <Route path="/malumot" element={<Malumot/>} />
       <Route path="/registratsya" element={<Registratsya/>} />
       <Route path="/dawnload" element={<Dawnload/>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
