import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronMFTUsers'] && SetData(window['VisualCronMFTUsers'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div>
            <p className="p-1 mb-0">Users count: { data ? data.length : 0 }</p>
            {
                data &&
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
                        {
                            data.map((mft, index) => (
                                <tr key={index}>
                                    <td>{ mft.email }</td>
                                    <td>{ mft.username }</td>
                                    <td>{ mft.name }</td>
                                    <td>{ mft.lastAccess }</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            }
        </div>
    )
}