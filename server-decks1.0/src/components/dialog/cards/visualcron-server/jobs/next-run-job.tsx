import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronNextRunJob
} from '../../../../../lib/cards'


const NextRunJob: FC<IViewProps> = (
    { card, onTitleUpdate }: IViewProps
): ReactElement => {
    const _card = card as VisualcronNextRunJob,
        [data, setData] = useState(_card.data),
        [job, setJob] =  useState(_card.settings.job),
        [selectedJob, setSelectedJob] = useState(_card.data.find(el => el.job === _card.settings.job))

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronNextRunJob
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        _card.title = `Next run of Job ${selectedJob ? `'${selectedJob.job}'` : ''}`
        onTitleUpdate && onTitleUpdate(_card.title)
        // eslint-disable-next-line
    }, [selectedJob])

    const resetLayout = () => {
        setData(_card.data)
        let job = _card.settings.job
        if (!_card.data.find(el => el.job === job)) {
            job = _card.settings.job = _card.data[0]?.job
        }
        setJob(job)
        console.log(job)
        setSelectedJob(_card.data.find(el => el.job === job))
    }

    const onChange = (value: string) => {
        _card.settings.job = value
        resetLayout()
    }

    return (
        <div className="p-1">
            <div id={`card-setting-${card.index}`} className="collapse">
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