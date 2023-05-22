import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronROITime
} from '../../../../../lib/cards'
import { convertMilisecondsToTimeFormat } from '../../../../../lib/utils'


const ROITime: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronROITime,
        [data, setData] = useState(_card.data),
        [from, setFrom] = useState(_card.settings.from),
        [to, setTo] = useState(_card.settings.to)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronROITime
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
        setFrom(_card.settings.from)
        setTo(_card.settings.to)
    }

    const onFromChange = (value: string) => {
        _card.settings.from = value
        resetLayout()
    }

    const onToChange = (value: string) => {
        _card.settings.to = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`card-setting-${card.index}`} className="collapse">
                <p className="mb-1">Date range:</p>
                <div className="input-group w-75">
                    <input type="date" className="form-control"
                        value={from}
                        onChange={e => onFromChange(e.target.value)}
                    />
                    <div className="input-group-text mx-1">to:</div>
                    <input type="date" className="form-control"
                        value={to}
                        onChange={e => onToChange(e.target.value)}
                    />
                </div>
            </div>
            <div className="main-area">
                <p>Range total</p>
                <h5 className="fw-light text-center m-0">
                    { convertMilisecondsToTimeFormat(data) }
                </h5>
            </div>
        </div>
    )
}
export default ROITime