import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronVersion
} from '../../../../../lib/decks'


const CurrentVersion: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronVersion,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronVersion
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
                <p>Version: { data.version }</p>
                <p className="m-0">Build Date: { data.date }</p>
            </div>
        </div>
    )
}
export default CurrentVersion