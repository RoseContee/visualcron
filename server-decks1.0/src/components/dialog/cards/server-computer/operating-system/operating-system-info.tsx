import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, ServerOSInfo
} from '../../../../../lib/cards'


const OSInfo: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as ServerOSInfo,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.ServerOSInfo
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
                <p>{ data.os }</p>
                <p className="m-0">Installed on: { data.installed_at }</p>
            </div>
        </div>
    )
}
export default OSInfo