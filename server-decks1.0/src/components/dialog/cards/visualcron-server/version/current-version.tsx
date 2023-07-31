import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronVersion
} from '../../../../../lib/cards'


const CurrentVersion: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronVersion,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronVersion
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
                <p>Version: { data.version }</p>
                <p className="m-0">Build Date: { data.date }</p>
            </div>
        </div>
    )
}
export default CurrentVersion