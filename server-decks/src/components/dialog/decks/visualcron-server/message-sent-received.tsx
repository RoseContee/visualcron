import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronMessages
} from '../../../../lib/decks'
import { numberFormat } from '../../../../lib/utils'


const MessageSetReceived: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronMessages,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _deck.data = store.getState().decks.VisualcronMessages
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
                        <th></th>
                        <th>Total</th>
                        <th>Month</th>
                        <th>Day</th>
                        <th>Hour</th>
                        <th>Minute</th>
                        <th>Second</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Sent</td>
                        <td>
                            {
                                numberFormat(data.sent.month + data.sent.day
                                    + data.sent.hour + data.sent.minute + data.sent.second)
                            }
                        </td>
                        <td>{ numberFormat(data.sent.month) }</td>
                        <td>{ numberFormat(data.sent.day) }</td>
                        <td>{ numberFormat(data.sent.hour) }</td>
                        <td>{ numberFormat(data.sent.minute) }</td>
                        <td>{ numberFormat(data.sent.second) }</td>
                    </tr>
                    <tr>
                        <td>Received</td>
                        <td>
                            {
                                numberFormat(data.received.month + data.received.day
                                    + data.received.hour + data.received.minute + data.received.second)
                            }
                        </td>
                        <td>{ numberFormat(data.received.month) }</td>
                        <td>{ numberFormat(data.received.day) }</td>
                        <td>{ numberFormat(data.received.hour) }</td>
                        <td>{ numberFormat(data.received.minute) }</td>
                        <td>{ numberFormat(data.received.second) }</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default MessageSetReceived