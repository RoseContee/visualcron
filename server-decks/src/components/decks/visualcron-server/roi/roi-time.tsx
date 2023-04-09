import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronROITime, IVisualcronROITimeData
} from '../../../../lib/decks'


const ROITime: FC<IViewProps> = (
    { deck, openSetting }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROITime,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(''),
        [to, setTo] = useState(''),
        [time, SetAmount] = useState()

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronROITime as IVisualcronROITimeData)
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
                <h5 className="fw-light text-center mb-0">{ time }</h5>
            </div>
        </div>
    )
}
export default ROITime