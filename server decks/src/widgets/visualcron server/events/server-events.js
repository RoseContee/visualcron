import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Events / Server events
            Server events
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Event Date</th>
                        <th>Server</th>
                        <th>Event Type</th>
                        <th>Message</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>12/24/2022 10:30AM</td>
                        <td>localhost</td>
                        <td>User Logon</td>
                        <td>User 'VisualCron Default Admin' logged in successfully through Windows Client from DESKTOP-PV06J73</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}