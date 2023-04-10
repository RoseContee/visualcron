import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronROIAmount, IVisualcronROIAmountData
} from '../../../../../lib/decks'


const ROIAmount: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROIAmount,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(''),
        [to, setTo] = useState('')

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronROIAmount as IVisualcronROIAmountData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse pb-1">
                <p className="mb-1">Date range:</p>
                <div className="input-group w-75">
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
            <div className="main-area">
                <p>Range total</p>
                <h5 className="fw-light text-center m-0">
                    ${ data.toFixed(2) }
                </h5>
            </div>
        </div>
    )
}
export default ROIAmount