import React, { FC, ReactElement, useEffect, useState } from 'react'
import Chart from 'react-apexcharts'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerHealthChart
} from '../../../../../lib/cards'
import { HealtChartOption } from '../../../../../lib/chart-options'


const ServerHealthChart: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronServerHealthChart,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronServerHealthChart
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