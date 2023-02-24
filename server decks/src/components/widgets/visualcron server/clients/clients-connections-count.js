import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronClientsCount'] && SetData(window['VisualCronClientsCount'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p>Connected Clients: { data.clients }</p>
            <p className="mb-0">Connected Users: { data.users }</p>
        </div>
    )
}