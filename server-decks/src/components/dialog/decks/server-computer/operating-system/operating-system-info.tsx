import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, ServerOSInfo, IServerOSInfoData
} from '../../../../../lib/decks'


const OSInfo: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as ServerOSInfo,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.ServerOSInfo as IServerOSInfoData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <div className="main-area">
                <p>{ data.os }</p>
                <p className="m-0">Installed on: { data.installed_at }</p>
            </div>
        </div>
    )
}
export default OSInfo