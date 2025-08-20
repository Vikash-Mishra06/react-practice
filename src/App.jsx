import React, { useState } from 'react'

const App = () => {

  let profiles = [
    {name: "Vikas", age: 21},
    {name: "Anup", age: 16},
    {name: "Amit", age: 21}
  ]

  let updatedProfiles = profiles.map((profile, idx) => {
    return <li key={idx}>
      name: {profile.name} | age: {profile.age}
    </li>
  })

  const [fullname, setfullname] = useState("")
  const [age, setage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newuser = { fullname, age}
    console.log(newuser)
  }

  return (
    <div>
      <h1>Register User</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Name' onChange={(e) => setfullname(e.target.value)}/>
        <input type="number" placeholder='Enter Age' onChange={(e) => setage(e.target.value)}/>
        <button>Submit</button>
      </form>

      <h2>Users Profile</h2>
      <ol>
        {updatedProfiles}
      </ol>
    </div>
  )
}

export default App