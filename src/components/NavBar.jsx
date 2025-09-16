import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { UserContext } from './Usercontex'

const NavBar = () => {

    const {cart} =  useContext(UserContext)
  return (
    <>
        <nav className='flex bg-amber-50 px-40 py-2 justify-between font-semibold '>
            <div className='text-xl'>logo</div>

            <ul className='flex gap-10'>
                <li><NavLink to='/' >Count</NavLink></li>
                <li><NavLink to='/contact'>Contact</NavLink></li>
                <li><NavLink to='/about'> About</NavLink></li>
                <li><NavLink to='/cart' >Cart{cart.length}</NavLink> </li>
            </ul>
            <div></div>
        </nav>
    </>
  )
}

export default NavBar