
import React from 'react'
import Home from './pages/Home/Home'
import Title_Card from './components/Title_Card'
import { Routes, Route } from 'react-router'
import Login from './pages/Login/Login.jsx'
import { Player } from './pages/Player/Player.jsx'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path="/player/:id" element={<Player />} />


      </Routes>
      {/* <Home /> */}
      {/* <Title_Card /> */}
    </div>
  )
}

export default App