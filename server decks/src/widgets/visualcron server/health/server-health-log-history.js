import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Health / Server health log history
            Server health log history
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Event date</th>
                        <th></th>
                        <th>Health</th>
                        <th>Server name</th>
                        <th>Reason for change</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>12/24/2022 10:30:00AM</td>
                        <td></td>
                        <td>Excellent</td>
                        <td>DESKTOP-PV06J73</td>
                        <td>Default Condition (Root Condition): (10.49 &lt;= 25 AND 10.49 &gt;= 0)</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}