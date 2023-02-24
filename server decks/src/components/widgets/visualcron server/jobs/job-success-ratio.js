import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import Chart from 'react-apexcharts'
import { ratioChartOption } from '../../../../lib/chart-options'

export default ({ openSetting }) => {
    const [data, SetData] = useState(),
        [job, SetJob] = useState(),
        [interval, SetInterval] = useState('today')

    useEffect(() => {
        const updateData = () => {
            const data = window['VisualCronJobSuccessRatio']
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

    return (
        <div className="p-1">
            <div className="settings-container" style={{height: openSetting ? 44 : 0}}>
                <div className="d-flex align-items-center">
                    Selected job:
                    <select className="ms-2"
                        onChange={({ target: { value } }) => SetJob(data.find(el => el.job === value))}
                    >
                        {
                            data &&
                            data.map((option, index) => (
                                <option key={index} value={option.job}>{ option.job }</option>
                            ))
                        }
                    </select>
                </div>
                <div className="d-flex align-items-center mt-1">
                    Interval:
                    <select className="ms-2"
                        onChange={({ target: { value } }) => SetInterval(value)}
                    >
                        <option value="today">Today</option>
                        <option value="week">Week</option>
                        <option value="month">Month</option>
                        <option value="year">Year</option>
                        <option value="all">All</option>
                    </select>
                </div>
            </div>
            {
                job ?
                <div className="d-flex align-items-center">
                    <div className="me-2">
                        <h6 className="fw-light">
                            <span className="me-2">{ job[interval].success } / { job[interval].total } successful.</span>
                            { job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0 }%
                        </h6>
                        <h6 className="fw-light mb-0">
                            <span className="me-2">{ job[interval].total - job[interval].success } / { job[interval].total } failed.</span>
                            { job[interval].total ? 100 - (job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0) : 0 }%
                        </h6>
                    </div>
                    <Chart options={ratioChartOption} type="pie" width={200}
                        series={[
                            job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0,
                            job[interval].total ? 100 - (job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0) : 0
                        ]}
                    />
                </div>
                :
                <p className="text-center py-3">
                    Please select job in settings <FontAwesomeIcon icon={faGear} />
                </p>
            }
        </div>
    )
}