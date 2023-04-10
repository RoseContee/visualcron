import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, ServerMemoryUsage, IServerMemoryUsageData
} from '../../../../lib/decks'


const MemoryUsage: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as ServerMemoryUsage,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.ServerMemoryUsage as IServerMemoryUsageData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div className="main-area">
                <p className="m-0">
                    { data.used.toFixed(2) }GB / { data.total.toFixed(2) }GB
                    ({ data.total ? Math.floor(data.used / data.total * 100) : 0 }%)
                </p>
            </div>
        </div>
    )
}
export default MemoryUsage