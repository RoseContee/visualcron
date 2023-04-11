import React, { FC, ReactElement, useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import store from '../../../../store'
import {
    IViewProps, VisualcronCPUUsage
} from '../../../../lib/decks'
import { CPUUsageChartOption } from '../../../../lib/chart-options'


const CPUUsage: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronCPUUsage,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronCPUUsage
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_deck.data)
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