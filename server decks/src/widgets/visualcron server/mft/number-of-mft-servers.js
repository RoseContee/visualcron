import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / MFT / Number of MFT Servers
            Number of MFT Servers
            <p>Servers count: 0</p>
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Server name</th>
                        <th>Ports</th>
                        <th>Type</th>
                        <th>State</th>
                        <th>Connections</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        </div>
    )
}