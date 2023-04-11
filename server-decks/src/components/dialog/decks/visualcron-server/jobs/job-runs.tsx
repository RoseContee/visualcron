import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobRuns
} from '../../../../../lib/decks'


const JobRuns: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobRuns,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState(_deck.settings.job),
        [selectedJob, setSelectedJob] = useState(_deck.data.find(el => el.job === _deck.settings.job))

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronJobRuns
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_deck.data)
        let job = _deck.settings.job
        if (!_deck.data.find(el => el.job === job)) {
            job = _deck.settings.job = _deck.data[0]?.job
        }
        setJob(job)
        setSelectedJob(_deck.data.find(el => el.job === job))
    }

    const onChange = (value: string) => {
        _deck.settings.job = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse">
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