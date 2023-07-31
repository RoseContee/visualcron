import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobRuns
} from '../../../../../lib/cards'


const JobRuns: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronJobRuns,
        [data, setData] = useState(_card.data),
        [job, setJob] = useState(_card.settings.job),
        [selectedJob, setSelectedJob] = useState(_card.data.find(el => el.job === _card.settings.job))

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronJobRuns
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
        let job = _card.settings.job
        if (!_card.data.find(el => el.job === job)) {
            job = _card.settings.job = _card.data[0]?.job
        }
        setJob(job)
        setSelectedJob(_card.data.find(el => el.job === job))
    }

    const onChange = (value: string) => {
        _card.settings.job = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`card-setting-${card.index}`} className="collapse">
                <div className="input-group w-50">
                    <div className="input-group-text me-1">
                        Selected job:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={data.map(option => option.job)}
                        value={job}
                        onChange={(value: string) => onChange(value)}
                    />
                </div>
            </div>
            <div className="main-area">
                <h6 className="fw-light">Today: { selectedJob?.today }</h6>
                <h6 className="fw-light">Last week: { selectedJob?.lastWeek }</h6>
                <h6 className="fw-light m-0">Last month: { selectedJob?.lastMonth }</h6>
            </div>
        </div>
    )
}
export default JobRuns