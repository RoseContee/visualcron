import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../store'
import {
    IViewProps, ServerComputerInfo, IServerComputerInfoData
} from '../../../lib/decks'


const ComputerInfo: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as ServerComputerInfo,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.ServerComputerInfo as IServerComputerInfoData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <p>Processor: { data.processor }</p>
            <p className="mb-0">Installed RAM: { data.ram }</p>
        </div>
    )
}
export default ComputerInfo