import React from 'react'
import logo from '../assets/blog2.jpeg'
import './navbar.css'
export default function Navbar() {
  return (
    <nav className='navbar'>
        <img src={logo} alt="" />
        <div className='navlinks'>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/account">Account</a>
        </div>
    </nav>
  )
}
