import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronLicense'] && SetData(window['VisualCronLicense'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div className="p-1">
            <p>Product name: { data ? data.product : 'N/A' }</p>
            <p>License status: { data ? data.status : 'N/A' }</p>
            <p>Activation code: { data ? data.code : 'N/A' }</p>
            <p>Expires: { data ? data.expires : 'N/A' }</p>
        </div>
    )
}