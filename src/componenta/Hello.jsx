import React from 'react'

export default function Hello() {

    const person = {
        name: "John",
        age: 30,
        city: "New York"
    };

  return (
    <div>
        <h1>Person Data</h1>
        <p>{person.name}</p>
        <p>{person.age}</p>
        <p>{person.city}</p>
    </div>
  )
}
