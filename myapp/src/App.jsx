import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Services from './Services'
import Contact from './Contact'
import Gallery from './Gallery'
import Login from './Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <BrowserRouter>
       
        <Routes>
          <Route path='/' element={<Login />}></Route>
        
          <Route path='/app' element={<Navbar/>}>
            <Route path="home" element={<Home />}></Route>
            <Route path="about" element={<About />}></Route>
            <Route path="services" element={<Services />}></Route>
            <Route path="gallery" element={<Gallery />}></Route>
            <Route path="contact" element={<Contact />}></Route>
          </Route>

        </Routes>
        </BrowserRouter>
         
    </>
  )
}

export default App;
