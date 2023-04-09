import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronROIAmount, IVisualcronROIAmountData
} from '../../../../lib/decks'


const ROIAmount: FC<IViewProps> = (
    { deck, openSetting }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROIAmount,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(''),
        [to, setTo] = useState(''),
        [amount, setAmount] = useState(0)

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
            <div className="settings-container" style={{height: openSetting ? 44 : 0}}>
                <div>Date range:</div>
                <div className="d-flex align-items-center mt-1">
                    <input type="date" onChange={e => setFrom(e.target.value)}/>
                    <span className="mx-2">to:</span>
                    <input type="date" onChange={e => setTo(e.target.value)} />
                </div>
            </div>
            <div>
                <p>Range total</p>
                <h5 className="fw-light text-center mb-0">${ amount.toFixed(2) }</h5>
            </div>
        </div>
    )
}
export default ROIAmount