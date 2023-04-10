import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../../components/select'
import store from '../../../../../../store'
import {
    IViewProps, VisualcronROIChartAmount, IVisualcronROIChartAmountData
} from '../../../../../../lib/decks'


const ChartAmount: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROIChartAmount,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(''),
        [to, setTo] = useState(''),
        typeOptions = [
            {text: 'None', value: ''},
            {text: 'Job', value: 'job'},
            {text: 'Day', value: 'day'},
            {text: 'Week', value: 'week'},
            {text: 'Month', value: 'month'},
            {text: 'Year', value: 'year'},
        ],
        [type, setType] = useState(''),
        [accumulate, setAccumulate] = useState(false)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronROIChartAmount as IVisualcronROIChartAmountData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse pb-1">
                <div className="row">
                    <div className="col-6">
                        <p className="mb-1">Date range:</p>
                        <div className="input-group">
                            <input type="date" className="form-control"
                                value={from}
                                onChange={e => setFrom(e.target.value)}
                            />
                            <div className="input-group-text mx-1">to:</div>
                            <input type="date" className="form-control"
                                value={to}
                                onChange={e => setTo(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="col-6">
                        <p className="mb-1">Grouping:</p>
                        <div className="input-group">
                            <Select className="form-control border-0 p-0"
                                options={typeOptions}
                                onChange={(value: string) => setType(value)}
                            />
                            <div className="input-group-text ms-1">
                                <label className="form-check">
                                    <input type="checkbox" className="form-check-input"
                                        checked={accumulate}
                                        onChange={e => setAccumulate(e.target.checked)}
                                    />
                                    <span className="form-check-label ms-1">Accumulate</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-area">
                <p></p>
            </div>
        </div>
    )
}
export default ChartAmount