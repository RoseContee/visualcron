import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../store'
import {
    IViewProps, VisualcronUptime, IVisualcronUptimeData
} from '../../../lib/decks'


const Uptime: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronUptime,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronUptime as IVisualcronUptimeData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <h4 className="text-center mb-0">{ data }</h4>
        </div>
    )
}
export default Uptime