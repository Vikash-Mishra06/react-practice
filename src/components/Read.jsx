import React from 'react'

const Read = (props) => {
    const users = props.user
    const setusers = props.setusers

    let updatedProfiles = users.map((user, idx) => {
        return <li key={idx}>
            name: {user.name} | age: {user.age}
        </li>
    })

    return (
        <div><h2>Users Profile</h2>
            <ol>
                {updatedProfiles}
            </ol></div>
    )
}

export default Read