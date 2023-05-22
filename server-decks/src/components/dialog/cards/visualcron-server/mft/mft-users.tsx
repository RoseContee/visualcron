import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronMFTUsers
} from '../../../../../lib/cards'


const MFTUsers: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronMFTUsers,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronMFTUsers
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
            <p className="p-1 mb-0">Users count: { data.length }</p>
            {
                data.length &&
                <table className="table-bordered w-100">
                    <thead>
                        <tr>
                            <th>Email</th>
                            <th>Username</th>
                            <th>Name</th>
                            <th>Last access</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((mft, index) => (
                                <tr key={index}>
                                    <td>{ mft.email }</td>
                                    <td>{ mft.username }</td>
                                    <td>{ mft.name }</td>
                                    <td>{ mft.lastAccess }</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            }
        </div>
    )
}
export default MFTUsers