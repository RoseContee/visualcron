import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronMFTServers, IVisualcronMFTServersData
} from '../../../../../lib/decks'


const MFTServers: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronMFTServers,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronMFTServers as IVisualcronMFTServersData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="main-area">
            <p className="p-1 m-0">Servers count: { data.length }</p>
            {
                data.length &&
                <table className="table-bordered w-100">
                    <thead>
                        <tr>
                            <th>Server name</th>
                            <th>Ports</th>
                            <th>Type</th>
                            <th>State</th>
                            <th>Connections</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((mft, index) => (
                                <tr key={index}>
                                    <td>{ mft.server }</td>
                                    <td>{ mft.ports }</td>
                                    <td>{ mft.type }</td>
                                    <td>{ mft.state }</td>
                                    <td>{ mft.connections }</td>
                                    <td>{ mft.status }</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            }
        </div>
    )
}
export default MFTServers