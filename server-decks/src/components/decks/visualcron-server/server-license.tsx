import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../store'
import {
    IViewProps, VisualcronLicense, IVisualcronLicenseData
} from '../../../lib/decks'


const ServerLicense: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronLicense,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronLicense as IVisualcronLicenseData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            <p>Product name: { data ? data.product : 'N/A' }</p>
            <p>License status: { data ? data.status : 'N/A' }</p>
            <p>Activation code: { data ? data.code : 'N/A' }</p>
            <p>Expires: { data ? data.expires : 'N/A' }</p>
        </div>
    )
}
export default ServerLicense