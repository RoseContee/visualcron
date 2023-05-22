import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, ServerNetworkInfo
} from '../../../../../lib/cards'


const NetworkInfo: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as ServerNetworkInfo,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.ServerNetworkInfo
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
                <p>Address: { data.address }</p>
                <p className="m-0">Domain name: { data.domain }</p>
            </div>
        </div>
    )
}
export default NetworkInfo