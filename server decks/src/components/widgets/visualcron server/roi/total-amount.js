import React, { useEffect, useState } from 'react'

export default ({ openSetting }) => {
    const [data, SetData] = useState(),
        [from, SetFrom] = useState(),
        [to, SetTo] = useState(),
        [amount, SetAmount] = useState(0)

    useEffect(() => {
        const updateData = () => {
            const data = window['VisualCronROIAmount']
            if (data && data.length) {
                SetData(data)
            }
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div className="p-1">
            <div className="settings-container" style={{height: openSetting ? 44 : 0}}>
                <div>Date range:</div>
                <div className="d-flex align-items-center mt-1">
                    <input type="date" onChange={({ target: { value }}) => SetFrom(value)}/>
                    <span className="mx-2">to:</span>
                    <input type="date" onChange={({ target: { value }}) => SetTo(value)} />
                </div>
            </div>
            <div>
                <p>Range total</p>
                <h5 className="fw-light text-center mb-0">${ amount.toFixed(2) }</h5>
            </div>
        </div>
    )
}