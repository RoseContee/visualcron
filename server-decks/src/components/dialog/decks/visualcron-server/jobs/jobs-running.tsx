import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobsRunning
} from '../../../../../lib/decks'


const JobsRunning: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobsRunning,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronJobsRunning
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_deck.data)
    }

    return (
        <div className="p-1">
            <div className="main-area">
                <h4 className="text-center fw-light m-0">
                    { data.running } / { data.total }
                    { data.total ? Math.floor(data.running / data.total * 100) : 0 }%
                </h4>
            </div>
        </div>
    )
}
export default JobsRunning