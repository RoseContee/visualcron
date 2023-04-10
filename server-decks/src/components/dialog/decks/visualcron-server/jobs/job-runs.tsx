import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobRuns, IVisualcronJobRunsData,
    IVisualcronJobRunsItem
} from '../../../../../lib/decks'


const JobRuns: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobRuns,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState<IVisualcronJobRunsItem | undefined>(_deck.data[0]),
        [jobOptions, setJobOptions] = useState<Array<string>>([]),
        [selectedJob, setSelectedJob] = useState<string | null>(null)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const data = store.getState().decks.VisualcronJobRuns as IVisualcronJobRunsData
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

    const onChange = (value: string) => {
        setJob(data.find(el => el.job === value))
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse pb-1">
                <div className="input-group w-50">
                    <div className="input-group-text me-1">
                        Selected job:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={jobOptions}
                        value={selectedJob}
                        onChange={(value: string) => onChange(value)}
                    />
                </div>
            </div>
            <div className="main-area">
                <h6 className="fw-light">Today: { job?.today }</h6>
                <h6 className="fw-light">Last week: { job?.lastWeek }</h6>
                <h6 className="fw-light m-0">Last month: { job?.lastMonth }</h6>
            </div>
        </div>
    )
}
export default JobRuns