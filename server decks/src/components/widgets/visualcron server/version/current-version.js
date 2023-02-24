import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronVersion'] && SetData(window['VisualCronVersion'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p>Version: { data.version }</p>
            <p className="mb-0">Build Date: { data.date }</p>
        </div>
    )
}