import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronLicense
} from '../../../../lib/decks'


const ServerLicense: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronLicense,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronLicense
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
                <p>Product name: { data ? data.product : 'N/A' }</p>
                <p>License status: { data ? data.status : 'N/A' }</p>
                <p>Activation code: { data ? data.code : 'N/A' }</p>
                <p className="m-0">Expires: { data ? data.expires : 'N/A' }</p>
            </div>
        </div>
    )
}
export default ServerLicense