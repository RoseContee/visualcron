import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronRunningJobs, IVisualcronRunningJobsData
} from '../../../../../lib/decks'


const RunningJobs: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronRunningJobs,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronRunningJobs as IVisualcronRunningJobsData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div className="main-area">
                <p className="m-0">
                    { data.running } / { data.total }
                    ({ data.total ? Math.floor(data.running / data.total) : 0 }%)
                </p>
            </div>
        </div>
    )
}
export default RunningJobs