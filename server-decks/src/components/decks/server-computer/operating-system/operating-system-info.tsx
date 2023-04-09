import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, ServerOSInfo, IServerOSInfoData
} from '../../../../lib/decks'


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
            <p>{ data.os }</p>
            <p className="mb-0">Installed on: { data.installed_at }</p>
        </div>
    )
}
export default OSInfo