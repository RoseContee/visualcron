import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronJobsRunning, IVisualcronJobsRunningData
} from '../../../../lib/decks'


const JobsRunning: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobsRunning,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronJobsRunning as IVisualcronJobsRunningData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="text-center p-1">
            <h4 className="fw-light mb-0">
                { data.running } / { data.total }
                { data.total ? Math.floor(data.running / data.total * 100) : 0 }%
            </h4>
        </div>
    )
}
export default JobsRunning