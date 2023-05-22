import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../../components/select'
import store from '../../../../../../store'
import {
    IViewProps, VisualcronROIChartAmount
} from '../../../../../../lib/cards'


const ChartAmount: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronROIChartAmount,
        [data, setData] = useState(_card.data),
        [from, setFrom] = useState(_card.settings.from),
        [to, setTo] = useState(_card.settings.to),
        [type, setType] = useState(_card.settings.type),
        [accumulate, setAccumulate] = useState(_card.settings.accumulate)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronROIChartAmount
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
        setType(_card.settings.type)
        setAccumulate(_card.settings.accumulate)
    }

    const onFromChange = (value: string) => {
        _card.settings.from = value
        resetLayout()
    }

    const onToChange = (value: string) => {
        _card.settings.to = value
        resetLayout()
    }

    const onTypeChange = (value: string) => {
        _card.settings.type = value
        resetLayout()
    }

    const onAccumulateChange = (value: boolean) => {
        _card.settings.accumulate = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`card-setting-${card.index}`} className="collapse">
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
                                options={_card.settings.typeOptions}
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