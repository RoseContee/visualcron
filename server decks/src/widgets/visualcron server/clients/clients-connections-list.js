import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Clients / Client connections list
            Client connections
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>UserName</th>
                        <th>WindowsUser</th>
                        <th>SID</th>
                        <th>DateOfConnection</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>VCClient</td>
                        <td>admin</td>
                        <td>MyCom</td>
                        <td>2</td>
                        <td>12/24/2022 10:35:26AM</td>
                        <td>192.168.8.30</td>
                    </tr>
                    <tr>
                        <td>TrayClient</td>
                        <td>VCTray Client</td>
                        <td>MyCom</td>
                        <td>2</td>
                        <td>12/24/2022 10:35:26AM</td>
                        <td>192.168.8.30</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}