import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronClientsList
} from '../../../../../lib/cards'


const ClientsList: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronClientsList,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronClientsList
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
        <div className="main-area">
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>UserName</th>
                        <th>WindowsUser</th>
                        <th>SID</th>
                        <th>DateOfConnection</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((connection, index) => (
                            <tr key={index}>
                                <td>{ connection.type }</td>
                                <td>{ connection.userName }</td>
                                <td>{ connection.windowsUser }</td>
                                <td>{ connection.sid }</td>
                                <td>{ connection.date }</td>
                                <td>{ connection.address }</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default ClientsList