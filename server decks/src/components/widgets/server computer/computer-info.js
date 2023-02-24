import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['ServerComputerInfo'] && SetData(window['ServerComputerInfo'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p>Processor: { data.processor }</p>
            <p className="mb-0">Installed RAM: { data.ram }</p>
        </div>
    )
}