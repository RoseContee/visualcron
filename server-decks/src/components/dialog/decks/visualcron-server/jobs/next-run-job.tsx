import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronNextRunJob
} from '../../../../../lib/decks'


const NextRunJob: FC<IViewProps> = (
    { deck, onTitleUpdate }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronNextRunJob,
        [data, setData] = useState(_deck.data),
        [job, setJob] =  useState(_deck.settings.job),
        [selectedJob, setSelectedJob] = useState(_deck.data.find(el => el.job === _deck.settings.job))

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronNextRunJob
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        _deck.title = `Next run of Job ${selectedJob ? `'${selectedJob.job}'` : ''}`
        onTitleUpdate && onTitleUpdate(_deck.title)
        // eslint-disable-next-line
    }, [selectedJob])

    const resetLayout = () => {
        setData(_deck.data)
        let job = _deck.settings.job
        if (!_deck.data.find(el => el.job === job)) {
            job = _deck.settings.job = _deck.data[0]?.job
        }
        setJob(job)
        console.log(job)
        setSelectedJob(_deck.data.find(el => el.job === job))
    }

    const onChange = (value: string) => {
        _deck.settings.job = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse">
                <Select className="form-control border-0 p-0"
                    options={data.map(option => option.job)}
                    value={job}
                    onChange={(value: string) => onChange(value)}
                />
            </div>
            <div className="main-area text-center">
                <h5 className="fw-light">{ selectedJob?.job }</h5>
                <h5 className="fw-light">N/A</h5>
                <p className="m-0">Next run: { selectedJob?.nextRun }</p>
            </div>
        </div>
    )
}
export default NextRunJob