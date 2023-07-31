import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronRunningJobs
} from '../../../../../lib/cards'


const RunningJobs: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronRunningJobs,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronRunningJobs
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
                <p className="m-0">
                    { data.running } / { data.total }
                    ({ data.total ? Math.floor(data.running / data.total) : 0 }%)
                </p>
            </div>
        </div>
    )
}
export default RunningJobs