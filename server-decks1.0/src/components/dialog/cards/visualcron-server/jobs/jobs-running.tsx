import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobsRunning
} from '../../../../../lib/cards'


const JobsRunning: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronJobsRunning,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronJobsRunning
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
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