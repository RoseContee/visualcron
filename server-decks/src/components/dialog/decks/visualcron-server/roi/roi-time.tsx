import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronROITime
} from '../../../../../lib/decks'
import { convertMilisecondsToTimeFormat } from '../../../../../lib/utils'


const ROITime: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROITime,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(_deck.settings.from),
        [to, setTo] = useState(_deck.settings.to)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronROITime
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_deck.data)
        setFrom(_deck.settings.from)
        setTo(_deck.settings.to)
    }

    const onFromChange = (value: string) => {
        _deck.settings.from = value
        resetLayout()
    }

    const onToChange = (value: string) => {
        _deck.settings.to = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse">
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