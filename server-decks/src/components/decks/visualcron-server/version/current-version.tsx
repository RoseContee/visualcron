import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronVersion, IVisualcronVersionData
} from '../../../../lib/decks'


const CurrentVersion: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronVersion,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronVersion as IVisualcronVersionData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <p>Version: { data.version }</p>
            <p className="mb-0">Build Date: { data.date }</p>
        </div>
    )
}
export default CurrentVersion