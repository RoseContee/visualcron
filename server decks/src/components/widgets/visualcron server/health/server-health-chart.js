import React, { useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import { healtChartOption } from '../../../../lib/chart-options'

export default () => {
    const [data, SetData] = useState([])

    useEffect(() => {
        const updateData = () => {
            window['VisualCronServerHealthChart'] && SetData(window['VisualCronServerHealthChart'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <div className="overflow-hidden p-1">
            <Chart options={healtChartOption} series={[{data: data}]} type="line" />
        </div>
    )
}