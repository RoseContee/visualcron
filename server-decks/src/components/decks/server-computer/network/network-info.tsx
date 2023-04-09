import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, IServerNetworkInfoData, ServerNetworkInfo
} from '../../../../lib/decks'


const NetworkInfo: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as ServerNetworkInfo,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.ServerNetworkInfo as IServerNetworkInfoData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <p>Address: { data.address }</p>
            <p className="mb-0">Domain name: { data.domain }</p>
        </div>
    )
}
export default NetworkInfo