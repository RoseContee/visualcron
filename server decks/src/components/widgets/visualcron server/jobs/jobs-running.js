import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronJobsRunning'] && SetData(window['VisualCronJobsRunning'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="text-center p-1">
            <h4 className="fw-light mb-0">
                { data.running } / { data.total } { data.total ? Math.floor(data.running / data.total * 100) : 0 }%
            </h4>
        </div>
    )
}