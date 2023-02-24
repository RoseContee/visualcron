import React, { useEffect, useState } from 'react'

export default ({ openSetting, SetTitle }) => {
    const [data, SetData] = useState(),
        [job, SetJob] = useState()

    useEffect(() => {
        const updateData = () => {
            const data = window['VisualCronNextRunJob']
            if (data && data.length) {
                SetData(data)
                SetJob(job => {
                    if (!job || !data.find(el => el.job === job.job)) job = data[0]
                    if (job) SetTitle(`Next run of Job '${job.job}'`)
                    return job
                })
            }
            setTimeout(updateData, 100)
        }

        updateData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onChange = value => {
        const job = data.find(el => el.job === value)
        SetTitle(`Next run of Job '${job.job}'`)
        SetJob(job)
    }

    return (
        <div className="p-1">
            <div className="settings-container" style={{height: openSetting ? 20 : 0}}>
                <select className="w-100"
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
            <div className="text-center">
                <h5 className="fw-light">{ job && job.job }</h5>
                <h5 className="fw-light">N/A</h5>
                <p className="mb-0">Next run: { job && job.nextRun }</p>
            </div>
        </div>
    )
}