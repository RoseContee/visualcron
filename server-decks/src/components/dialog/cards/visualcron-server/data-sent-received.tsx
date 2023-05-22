import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronData
} from '../../../../lib/cards'
import { byteFormat } from '../../../../lib/utils'


const DataSentReceived: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronData,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronData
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
                                byteFormat(data.sent.month + data.sent.day
                                    + data.sent.hour + data.sent.minute + data.sent.second)
                            }
                        </td>
                        <td>{ byteFormat(data.sent.month) }</td>
                        <td>{ byteFormat(data.sent.day) }</td>
                        <td>{ byteFormat(data.sent.hour) }</td>
                        <td>{ byteFormat(data.sent.minute) }</td>
                        <td>{ byteFormat(data.sent.second) }</td>
                    </tr>
                    <tr>
                        <td>Received</td>
                        <td>
                            {
                                byteFormat(data.received.month + data.received.day
                                    + data.received.hour + data.received.minute + data.received.second)
                            }
                        </td>
                        <td>{ byteFormat(data.received.month) }</td>
                        <td>{ byteFormat(data.received.day) }</td>
                        <td>{ byteFormat(data.received.hour) }</td>
                        <td>{ byteFormat(data.received.minute) }</td>
                        <td>{ byteFormat(data.received.second) }</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default DataSentReceived