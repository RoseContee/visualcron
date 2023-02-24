import React, { useEffect, useState } from 'react'

export default ({ openSetting }) => {
    const [data, SetData] = useState(),
        [job, SetJob] = useState()

    useEffect(() => {
        const updateData = () => {
            const data = window['VisualCronJobRuns']
            if (data && data.length) {
                SetData(data)
                SetJob(job => {
                    if (!job || !data.find(el => el.job === job.job)) job = data[0]
                    return job
                })
            }
            setTimeout(updateData, 100)
        }

        updateData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onChange = value => SetJob(data.find(el => el.job === value))

    return (
        <div className="p-1">
            <div className="settings-container" style={{height: openSetting ? 20 : 0}}>
                <div className="d-flex align-items-center">
                    Selected job:
                    <select className="ms-2"
                        onChange={({ target: { value } }) => onChange(value)}
                    >
                        {
                            data &&
                            data.map((option, index) => (
                                <option key={index} value={option.job}>{ option.job }</option>
                            ))
                        }
                    </select>
                </div>
            </div>
            <div>
                <h6 className="fw-light">Today: { job && job.today }</h6>
                <h6 className="fw-light">Last week: { job && job.lastWeek }</h6>
                <h6 className="fw-light mb-0">Last month: { job && job.lastMonth }</h6>
            </div>
        </div>
    )
}