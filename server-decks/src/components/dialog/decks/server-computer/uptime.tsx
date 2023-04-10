import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, ServerUptime, IServerUptimeData
} from '../../../../lib/decks'


const Uptime: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as ServerUptime,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.ServerUptime as IServerUptimeData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div className="main-area">
                <h4 className="text-center m-0">{ data }</h4>
            </div>
        </div>
    )
}
export default Uptime