import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronClientsList
} from '../../../../../lib/decks'


const ClientsList: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronClientsList,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronClientsList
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