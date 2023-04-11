import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronClientsCount
} from '../../../../../lib/decks'


const Count: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronClientsCount,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronClientsCount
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
                <p>Connected Clients: { data.clients }</p>
                <p className="m-0">Connected Users: { data.users }</p>
            </div>
        </div>
    )
}
export default Count