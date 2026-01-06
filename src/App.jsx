import { useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage/HomePage'
import Navbar from './components/Navbar/Navbar'
import ProjectCard from './components/Cards/Cards'
import { projects_data } from './data/projects'

import { Outlet } from 'react-router-dom'

function App() {
  
  return (
    <>
    <header>
      <Navbar />
    </header>
    <main>
      <Outlet/>
    </main>
    <footer>
      
    </footer>
    </>
  )
}

export default App
