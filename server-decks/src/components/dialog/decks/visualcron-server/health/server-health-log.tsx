import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerHealthLog
} from '../../../../../lib/decks'

import Iconhealth1 from '../../../../../assets/icons/health_116.png'
import Iconhealth2 from '../../../../../assets/icons/health_216.png'
import Iconhealth3 from '../../../../../assets/icons/health_316.png'
import Iconhealth4 from '../../../../../assets/icons/health_416.png'
import Iconhealth5 from '../../../../../assets/icons/health_516.png'


const ServerHealthLog: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronServerHealthLog,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronServerHealthLog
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
                        <th>Event date</th>
                        <th></th>
                        <th>Health</th>
                        <th>Server name</th>
                        <th>Reason for change</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((log, index) => (
                            <tr key={index}>
                                <td>{ log.date }</td>
                                <td>
                                    <img className="d-block icon" alt="Health"
                                        src={
                                            log.health === 1 ? Iconhealth1
                                            : log.health === 2 ? Iconhealth2
                                            : log.health === 3 ? Iconhealth3
                                            : log.health === 4 ? Iconhealth4
                                            : Iconhealth5
                                        }
                                    />
                                </td>
                                <td>
                                    {
                                        log.health === 1 ? 'Very bad'
                                        : log.health === 2 ? 'Bad'
                                        : log.health === 3 ? 'Ok'
                                        : log.health === 4 ? 'Good'
                                        : 'Excellent'
                                    }
                                </td>
                                <td>{ log.server }</td>
                                <td>{ log.reason }</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default ServerHealthLog