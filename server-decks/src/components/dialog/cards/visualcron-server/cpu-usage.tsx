import React, { FC, ReactElement, useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import store from '../../../../store'
import {
    IViewProps, VisualcronCPUUsage
} from '../../../../lib/cards'
import { CPUUsageChartOption } from '../../../../lib/chart-options'


const CPUUsage: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronCPUUsage,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronCPUUsage
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
    }

    return (
        <div className="p-1">
            <div className="main-area">
                <div className="d-flex align-items-center">
                    <Chart className="chart" type="radialBar" width={200}
                        options={CPUUsageChartOption}
                        series={[data]}
                    />
                    <h4 className="m-0">{ data }%</h4>
                </div>
            </div>
        </div>
    )
}
export default CPUUsage