import React, { useMemo, useState } from 'react'
import TransactionData from '../../Data/TransactionData'
import './TransactionsView.css'

const TransactiosView = () => {

    const [query, setQuery] = useState('')
    const usersArray = useMemo(() => (
        Array.isArray(TransactionData) ? TransactionData : []
    ), [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return usersArray

        return usersArray.filter(u => {
            const id = String(u.txnId || '').toLowerCase()
            const user = String(u.user || '').toLowerCase()
            const offer = String(u.offer || '').toLowerCase()

            return (
                id.includes(q) ||
                user.includes(q) ||
                offer.includes(q)
            )
        })
    }, [query, usersArray])

    if (!Array.isArray(usersArray)) {
        return <div style={{ padding: 20 }}> Invalid data format</div>;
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
                className='input-field-transactions'
            />
            <div className="table-wrap-tarnsactions">
                <table className='transacitions-table'>
                    <thead>
                        <tr>
                            <th>Txn ID</th>
                            <th>User</th>
                            <th>Offer</th>
                            <th>Order Value</th>
                            <th>Cashback Amount</th>
                            <th>Platform Cut</th>
                            <th>Net Payable to User</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Approved At</th>
                            <th>Tracking ID</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((user) => (
                            <tr key={user.txnId}>
                                <td>{user.txnId}</td>
                                <td>{user.user}</td>
                                <td>{user.offer}</td>
                                <td>{user.orderValue}</td>
                                <td>{user.cashbackAmount}</td>
                                <td>{user.platformCut}</td>
                                <td>{user.netPayable}</td>
                                <td>
                                    <span className={`status ${user.status ? user.status.toLowerCase() : 'unknown'}`}>
                                        {user.status || 'Unknown'}
                                    </span>
                                </td>

                                <td>{user.createdAt}</td>
                                <td>{user.approvedAt}</td>
                                <td>{user.trackingId}</td>
                                <td>{user.actions}</td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default TransactiosView
