import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronJobRuns, IVisualcronJobRunsData,
    IVisualcronJobRunsItem
} from '../../../../lib/decks'


const JobRuns: FC<IViewProps> = (
    { deck, openSetting }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobRuns,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState<IVisualcronJobRunsItem | undefined>(_deck.data[0])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const data = store.getState().decks.VisualcronJobRuns as IVisualcronJobRunsData
            setData(data)
            setJob(job => {
                if (!job || !data.find(el => el.job === job?.job)) job = data[0]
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
            <div className="settings-container" style={{height: openSetting ? 20 : 0}}>
                <div className="d-flex align-items-center">
                    Selected job:
                    <select className="ms-2"
                        onChange={e => onChange(e.target.value)}
                    >
                        {
                            data.map((option, index) => (
                                <option key={index} value={option.job}>{ option.job }</option>
                            ))
                        }
                    </select>
                </div>
            </div>
            <div>
                <h6 className="fw-light">Today: { job?.today }</h6>
                <h6 className="fw-light">Last week: { job?.lastWeek }</h6>
                <h6 className="fw-light mb-0">Last month: { job?.lastMonth }</h6>
            </div>
        </div>
    )
}
export default JobRuns