import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/Nav'
import Hero from './pages/Hero'
import Banner from './pages/Banner'
import Starter from './pages/Starter'
import Courasel from './pages/Courasel'
import Footer from './pages/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='absolute'> <Nav/></div>
      <Hero/>
      <Banner/>
      <Starter/>
      <Courasel/>
      <Footer/>
    </>
  )
}

export default App
