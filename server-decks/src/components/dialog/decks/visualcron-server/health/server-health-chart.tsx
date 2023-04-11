import React, { FC, ReactElement, useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerHealthChart
} from '../../../../../lib/decks'
import { HealtChartOption } from '../../../../../lib/chart-options'


const ServerHealthChart: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronServerHealthChart,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronServerHealthChart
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