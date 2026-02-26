import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Homepage from './Pages/Homepage'
import { Routes, Route } from "react-router-dom"
const App = () => {
  return (
    <div className=' text-white'>
  <Navbar/>

  <main className='min-h-screen'>
    <Routes>
        <Route path="/"element={<Homepage/>} />
    
      </Routes>
  </main>
  <Footer/>
    </div>
  )
}

export default App
