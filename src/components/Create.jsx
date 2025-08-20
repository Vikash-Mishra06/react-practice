import React, { useState } from 'react'

const Create = (props) => {
    const [fullname, setfullname] = useState("")
    const [age, setage] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        const newuser = { fullname, age }
    }

    return (
        <div><h1>Register User</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter Name' onChange={(e) => setfullname(e.target.value)} />
                <input type="number" placeholder='Enter Age' onChange={(e) => setage(e.target.value)} />
                <button>Submit</button>
            </form></div>
    )
}

export default Create