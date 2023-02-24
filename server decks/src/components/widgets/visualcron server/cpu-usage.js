import React, { useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import { cpuUsageChartOption } from '../../../lib/chart-options'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronCPUUsage'] && SetData(window['VisualCronCPUUsage'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-1">
            <div className="d-flex align-items-center">
                <Chart className="chart" options={cpuUsageChartOption} series={[data]} type="radialBar" width={200} />
                <h4 className="mb-0">{ data }%</h4>
            </div>
        </div>
    )
}