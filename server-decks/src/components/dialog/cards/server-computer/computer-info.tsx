import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, ServerComputerInfo
} from '../../../../lib/cards'


const ComputerInfo: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as ServerComputerInfo,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.ServerComputerInfo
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
                <p>Processor: { data.processor }</p>
                <p className="m-0">Installed RAM: { data.ram }</p>
            </div>
        </div>
    )
}
export default ComputerInfo