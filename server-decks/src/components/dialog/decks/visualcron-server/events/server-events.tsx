import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerEvents, IVisualcronServerEventsData
} from '../../../../../lib/decks'

import IconFlag from '../../../../../assets/icons/event.png'


const ServerEvents: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronServerEvents,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronServerEvents as IVisualcronServerEventsData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="main-area">
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th></th>
                        <th>Event Date</th>
                        <th>Server</th>
                        <th>Event Type</th>
                        <th>Message</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((event, index) => (
                            <tr key={index}>
                                <td><img src={IconFlag} alt="Event" className="icon" /></td>
                                <td>{ event.date }</td>
                                <td>{ event.server }</td>
                                <td>{ event.type }</td>
                                <td>{ event.message }</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default ServerEvents