import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronRoles'] && SetData(window['VisualCronRoles'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            {
                data &&
                data.map((role, index) => (
                    <span key={index} className="role">{ role }</span>
                ))
            }
        </div>
    )
}