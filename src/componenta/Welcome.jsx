import React from 'react'
import { Link } from 'react-router-dom'

export default function Welcome({name,age}) {

  return (
    <div>
      Welcome to the React App!
      <p>My name is {name} and i am {age} years old.</p>

      <Link style={{backgroundColor:"green",width: "200px"}} to={'/account'}>Go to Account Page</Link>
    </div>
  )
}
