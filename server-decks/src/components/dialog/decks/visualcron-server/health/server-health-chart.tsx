import React, { FC, ReactElement, useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerHealthChart, IVisualcronServerHealthChartData
} from '../../../../../lib/decks'
import { HealtChartOption } from '../../../../../lib/chart-options'


const ServerHealthChart: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronServerHealthChart,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronServerHealthChart as IVisualcronServerHealthChartData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="main-area">
            <div className="overflow-hidden p-1">
                <Chart type="line"
                    options={HealtChartOption}
                    series={[{data: data}]}
                />
            </div>
        </div>
    )
}
export default ServerHealthChart