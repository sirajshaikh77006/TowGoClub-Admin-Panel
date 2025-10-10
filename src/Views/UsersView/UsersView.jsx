import React, { useState, useMemo } from 'react'
import './UsersView.css'
import UserViewData from '../../Data/UserViewData'

const UsersView = () => {

    const [query, setQuery] = useState('')
    const usersArray = useMemo(() => (
        Array.isArray(UserViewData) ? UserViewData : []
    ), [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return usersArray

        return usersArray.filter(u => {
            const id = String(u.id || '').toLowerCase()
            const name = String(u.name || '').toLowerCase()
            const email = String(u.email || '').toLowerCase()
            const phone = String(u.phone || '').toLowerCase()

            return (
                id.includes(q) ||
                name.includes(q) ||
                email.includes(q) ||
                phone.includes(q)
            )
        })
    }, [query, usersArray])

    if (!Array.isArray(usersArray)) {
        return <div style={{ padding: 20 }}>⚠️ Invalid data format</div>;
    }

    if (usersArray.length === 0) {
        return <div style={{ padding: 20 }}>No user data available.</div>;
    }


    return (
        <div className='users-view'>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder='Search by Email, Phone, Name or ID...'
                className='input-field'
            />
            <div className="table-wrap">
                <table className='users-table'>
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Joined Date</th>
                            <th>Total Earned</th>
                            <th>Pending</th>
                            <th>Approved</th>
                            <th>Last Active</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.joinedDate}</td>
                                <td>{user.totalEarned}</td>
                                <td>{user.pending}</td>
                                <td>{user.approved}</td>
                                <td>{user.lastActive}</td>
                                <td>
                                    <span className={`status ${user.status ? user.status.toLowerCase() : 'unknown'}`}>
                                        {user.status || 'Unknown'}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn-view">View</button>
                                    <button className="btn-edit">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>



    )
}

export default UsersView



