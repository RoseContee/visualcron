import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronRunningJobs'] && SetData(window['VisualCronRunningJobs'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <p className="mb-0">
                { data.running } / { data.total } ({ data.total ? Math.floor(data.running / data.total) : 0 }%)
            </p>
        </div>
    )
}