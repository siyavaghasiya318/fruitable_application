import React from 'react'
import Count from './components/Count'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { UserProvider } from './components/Usercontex'
import Contact from './components/Contact'
import { About } from './components/About'
import Cart from './components/Cart'
import Getid from './components/Getid'

const App = () => {
  return (
    <>
      <UserProvider>
      <BrowserRouter>
         <NavBar/>
        <Routes>
          <Route path='/' element={<Count/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/getid/:id" element={<Getid/>}/>
        </Routes>
      </BrowserRouter>
      </UserProvider>
    </>
  )
}

export default App