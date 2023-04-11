import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronRunningJobs
} from '../../../../../lib/decks'


const RunningJobs: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronRunningJobs,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronRunningJobs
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
                <p className="m-0">
                    { data.running } / { data.total }
                    ({ data.total ? Math.floor(data.running / data.total) : 0 }%)
                </p>
            </div>
        </div>
    )
}
export default RunningJobs