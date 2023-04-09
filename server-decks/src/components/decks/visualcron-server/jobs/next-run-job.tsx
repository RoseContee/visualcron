import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronNextRunJob, IVisualcronNextRunJobData,
    IVisualcronNextRunJobItem
} from '../../../../lib/decks'


const NextRunJob: FC<IViewProps> = (
    { deck, openSetting, onUpdateTitle }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronNextRunJob,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState<IVisualcronNextRunJobItem | undefined>(_deck.data[0])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const data = store.getState().decks.VisualcronNextRunJob as IVisualcronNextRunJobData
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

    useEffect(() => {
        if (job && onUpdateTitle) onUpdateTitle(`Next run of Job '${job.job}'`)
    }, [job])

    const onChange = (value: string) => {
        setJob(data.find(el => el.job === value))
    }

    return (
        <div className="p-1">
            <div className="settings-container" style={{height: openSetting ? 20 : 0}}>
                <select className="w-100"
                    onChange={e => onChange(e.target.value)}
                >
                    {
                        data.map((option, index) => (
                            <option key={index} value={option.job}>{ option.job }</option>
                        ))
                    }
                </select>
            </div>
            <div className="text-center">
                <h5 className="fw-light">{ job?.job }</h5>
                <h5 className="fw-light">N/A</h5>
                <p className="mb-0">Next run: { job?.nextRun }</p>
            </div>
        </div>
    )
}
export default NextRunJob