import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronMFTServers'] && SetData(window['VisualCronMFTServers'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div>
            <p className="p-1 mb-0">Servers count: { data ? data.length : 0 }</p>
            {
                data &&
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
                        {
                            data.map((mft, index) => (
                                <tr key={index}>
                                    <td>{ mft.server }</td>
                                    <td>{ mft.ports }</td>
                                    <td>{ mft.type }</td>
                                    <td>{ mft.state }</td>
                                    <td>{ mft.connections }</td>
                                    <td>{ mft.status }</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            }
        </div>
    )
}