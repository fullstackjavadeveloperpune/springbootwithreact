import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AddEmployee } from './components/AddEmployee'
import { ShowEmployee } from './components/ShowEmployee'

function App() {
  

  return (
    <>
      
      <Router>
        <Routes>
          <Route exact path='/add-employee' element={<AddEmployee />} />

          <Route exact path='/' element={<ShowEmployee />} />
        </Routes>
      </Router>

    </>
  )
}

export default App
