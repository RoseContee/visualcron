import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / MFT / Number of Connected users
            Number of Connnected users
            <p>Users count: 0</p>
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Name</th>
                        <th>Last access</th>
                    </tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        </div>
    )
}