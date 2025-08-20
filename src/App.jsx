import React, { useState } from 'react'
import Create from './components/Create'
import Read from './components/Read'

const App = () => {

  const [user, setuser] = useState([
    { name: "Vikas", age: 21 },
    { name: "Anup", age: 16 },
    { name: "Amit", age: 21 }
  ])



  return (
    <div>
      <Create user = {user} setuser = {setuser}/>
      <Read user = {user} setuser = {setuser}/>
    </div>
  )
}

export default App