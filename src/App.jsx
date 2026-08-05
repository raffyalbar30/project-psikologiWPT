import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Dashboardpage from './pages/Dashboardpage'
import Routers from './Routers';
import Pesertapage from './pages/Pesertapage';

function App() {

  return (
      <Routes>
             <Route path="/Dashboard" element={<Routers Children={<Dashboardpage/>}/>}/>
             <Route path="/Peserta" element={<Routers Children={<Pesertapage/>}/>}/>
      </Routes>
  )
}

export default App
