import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronNextRunJob, IVisualcronNextRunJobData,
    IVisualcronNextRunJobItem
} from '../../../../../lib/decks'


const NextRunJob: FC<IViewProps> = (
    { deck, onUpdateTitle }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronNextRunJob,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState<IVisualcronNextRunJobItem | undefined>(_deck.data[0]),
        [jobOptions, setJobOptions] = useState<Array<string>>([]),
        [selectedJob, setSelectedJob] = useState<string | null>(null)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const data = store.getState().decks.VisualcronNextRunJob as IVisualcronNextRunJobData
            setData(data)
            setJobOptions(data.map(option => option.job))
            setJob(job => {
                if (!job || !data.find(el => el.job === job?.job)) {
                    job = data[0]
                    setSelectedJob(job?.job)
                }
                return job
            })
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        if (job && onUpdateTitle) onUpdateTitle(`Next run of Job '${job.job}'`)
        // eslint-disable-next-line
    }, [job])

    const onChange = (value: string) => {
        setJob(data.find(el => el.job === value))
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse pb-1">
                <Select className="form-control border-0 p-0"
                    options={jobOptions}
                    value={selectedJob}
                    onChange={(value: string) => onChange(value)}
                />
            </div>
            <div className="main-area text-center">
                <h5 className="fw-light">{ job?.job }</h5>
                <h5 className="fw-light">N/A</h5>
                <p className="m-0">Next run: { job?.nextRun }</p>
            </div>
        </div>
    )
}
export default NextRunJob