import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['ServerOSInfo'] && SetData(window['ServerOSInfo'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p>{ data.os }</p>
            <p className="mb-0">Installed on: { data.installed_at }</p>
        </div>
    )
}