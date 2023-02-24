import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronMemoryUsage'] && SetData(window['VisualCronMemoryUsage'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p className="mb-0">
                { data.used.toFixed(2) }GB / { data.total.toFixed(2) }GB ({ data.total ? Math.floor(data.used / data.total * 100) : 0 }%)
            </p>
        </div>
    )
}