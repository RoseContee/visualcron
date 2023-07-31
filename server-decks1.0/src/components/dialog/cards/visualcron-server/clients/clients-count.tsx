import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronClientsCount
} from '../../../../../lib/cards'


const Count: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronClientsCount,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronClientsCount
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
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