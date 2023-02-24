import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['ServerNetworkInfo'] && SetData(window['ServerNetworkInfo'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p>Address: { data.address }</p>
            <p className="mb-0">Domain name: { data.domain }</p>
        </div>
    )
}