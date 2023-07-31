import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronLicense
} from '../../../../lib/cards'


const ServerLicense: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronLicense,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronLicense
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
                <p>Product name: { data ? data.product : 'N/A' }</p>
                <p>License status: { data ? data.status : 'N/A' }</p>
                <p>Activation code: { data ? data.code : 'N/A' }</p>
                <p className="m-0">Expires: { data ? data.expires : 'N/A' }</p>
            </div>
        </div>
    )
}
export default ServerLicense