import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Herosection from './components/Hero-section'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    
    <div>
      <Navbar/>
      <Herosection/>
      <Footer/>
      
    </div>


  )
}

export default App
