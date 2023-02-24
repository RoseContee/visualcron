import React, { useEffect, useState } from 'react'

export default ({ openSetting }) => {
    const [data, SetData] = useState(),
        [from, SetFrom] = useState(),
        [to, SetTo] = useState(),
        [time, SetAmount] = useState()

    useEffect(() => {
        const updateData = () => {
            const data = window['VisualCronROIChartAmount']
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
                <div className="row">
                    <div className="col-6">
                        <div>Date range:</div>
                        <div className="d-flex align-items-center mt-1">
                            <input type="date" onChange={({ target: { value }}) => SetFrom(value)}/>
                            <span className="mx-2">to:</span>
                            <input type="date" onChange={({ target: { value }}) => SetTo(value)} />
                        </div>
                    </div>
                    <div className="col-6">
                        <div>Grouping:</div>
                        <div className="d-flex align-items-center mt-1">
                            <select className="me-2"
                                onChange={({ target: { value }}) => SetFrom(value)}
                            >
                                <option value="">None</option>
                                <option value="job">Job</option>
                                <option value="day">Day</option>
                                <option value="week">Week</option>
                                <option value="month">Month</option>
                                <option value="year">Year</option>
                            </select>
                            <label className="form-check mb-0">
                                <input className="form-check-input" type="checkbox" />
                                <span className="form-check-label">Accumulate</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <p>Range total</p>
                <h5 className="fw-light text-center mb-0">{ time }</h5>
            </div>
        </div>
    )
}