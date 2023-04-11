import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../../components/select'
import store from '../../../../../../store'
import {
    IViewProps, VisualcronROIChartAmount
} from '../../../../../../lib/decks'


const ChartAmount: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronROIChartAmount,
        [data, setData] = useState(_deck.data),
        [from, setFrom] = useState(_deck.settings.from),
        [to, setTo] = useState(_deck.settings.to),
        [type, setType] = useState(_deck.settings.type),
        [accumulate, setAccumulate] = useState(_deck.settings.accumulate)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronROIChartAmount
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
        setType(_deck.settings.type)
        setAccumulate(_deck.settings.accumulate)
    }

    const onFromChange = (value: string) => {
        _deck.settings.from = value
        resetLayout()
    }

    const onToChange = (value: string) => {
        _deck.settings.to = value
        resetLayout()
    }

    const onTypeChange = (value: string) => {
        _deck.settings.type = value
        resetLayout()
    }

    const onAccumulateChange = (value: boolean) => {
        _deck.settings.accumulate = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse">
                <div className="row">
                    <div className="col-6">
                        <p className="mb-1">Date range:</p>
                        <div className="input-group">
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
                    <div className="col-6">
                        <p className="mb-1">Grouping:</p>
                        <div className="input-group">
                            <Select className="form-control border-0 p-0"
                                options={_deck.settings.typeOptions}
                                value={type}
                                onChange={(value: string) => onTypeChange(value)}
                            />
                            <div className="input-group-text ms-1">
                                <label className="form-check">
                                    <input type="checkbox" className="form-check-input"
                                        checked={accumulate}
                                        onChange={e => onAccumulateChange(e.target.checked)}
                                    />
                                    <span className="form-check-label ms-1">Accumulate</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-area">
                <p>{ data }</p>
            </div>
        </div>
    )
}
export default ChartAmount