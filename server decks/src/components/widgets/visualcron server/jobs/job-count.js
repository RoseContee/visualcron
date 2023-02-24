import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronJobCount'] && SetData(window['VisualCronJobCount'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div className="text-center p-1">
            <h4 className="fw-light mb-0">{ data || 0 }</h4>
        </div>
    )
}