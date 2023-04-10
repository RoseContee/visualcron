import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobCount, IVisualcronJobCountData
} from '../../../../../lib/decks'


const JobCount: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobCount,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronJobCount as IVisualcronJobCountData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div className="main-area">
                <h4 className="text-center fw-light m-0">
                    { data }
                </h4>
            </div>
        </div>
    )
}
export default JobCount