import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronMemoryUsage
} from '../../../../lib/cards'


const MemoryUsage: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronMemoryUsage,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronMemoryUsage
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
                <p className="m-0">
                    { data.used.toFixed(2) }GB / { data.total.toFixed(2) }GB
                    ({ data.total ? Math.floor(data.used / data.total * 100) : 0 }%)
                </p>
            </div>
        </div>
    )
}
export default MemoryUsage