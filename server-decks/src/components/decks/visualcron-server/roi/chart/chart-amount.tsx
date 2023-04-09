import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronROIChartAmount, IVisualcronROIChartAmountData
} from '../../../../../lib/decks'


const ChartAmount: FC<IViewProps> = (
    { deck, openSetting }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROIChartAmount,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(''),
        [to, setTo] = useState(''),
        [amount, SetAmount] = useState()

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
            <div className="settings-container" style={{height: openSetting ? 44 : 0}}>
                <div className="row">
                    <div className="col-6">
                        <div>Date range:</div>
                        <div className="d-flex align-items-center mt-1">
                            <input type="date" onChange={e => setFrom(e.target.value)}/>
                            <span className="mx-2">to:</span>
                            <input type="date" onChange={e => setTo(e.target.value)} />
                        </div>
                    </div>
                    <div className="col-6">
                        <div>Grouping:</div>
                        <div className="d-flex align-items-center mt-1">
                            <select className="me-2"
                                onChange={() => {}}
                            >
                                <option value="">None</option>
                                <option value="job">Job</option>
                                <option value="day">Day</option>
                                <option value="week">Week</option>
                                <option value="month">Month</option>
                                <option value="year">Year</option>
                            </select>
                            <label className="form-check mb-0">
                                <input className="form-check-input" type="checkbox" />
                                <span className="form-check-label">Accumulate</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <p>Range total</p>
                <h5 className="fw-light text-center mb-0">{ amount }</h5>
            </div>
        </div>
    )
}
export default ChartAmount