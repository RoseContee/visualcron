import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronClientsList'] && SetData(window['VisualCronClientsList'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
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
                {
                    data &&
                    data.map((connection, index) => (
                        <tr key={index}>
                            <td>{ connection.type }</td>
                            <td>{ connection.userName }</td>
                            <td>{ connection.windowsUser }</td>
                            <td>{ connection.sid }</td>
                            <td>{ connection.date }</td>
                            <td>{ connection.address }</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}