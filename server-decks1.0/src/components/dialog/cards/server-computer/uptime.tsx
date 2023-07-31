import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, ServerUptime
} from '../../../../lib/cards'


const Uptime: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as ServerUptime,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.ServerUptime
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
                <h4 className="text-center m-0">{ data }</h4>
            </div>
        </div>
    )
}
export default Uptime