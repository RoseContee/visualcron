import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, IServerNetworkInfoData, ServerNetworkInfo
} from '../../../../../lib/decks'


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
            <div className="main-area">
                <p>Address: { data.address }</p>
                <p className="m-0">Domain name: { data.domain }</p>
            </div>
        </div>
    )
}
export default NetworkInfo