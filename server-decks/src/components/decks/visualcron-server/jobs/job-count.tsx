import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronJobCount, IVisualcronJobCountData
} from '../../../../lib/decks'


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
        <div className="text-center p-1">
            <h4 className="fw-light mb-0">{ data }</h4>
        </div>
    )
}
export default JobCount