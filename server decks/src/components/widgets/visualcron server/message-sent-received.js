import React, { useEffect, useState } from 'react'
import { numberFormat } from '../../../lib/utils'

export default () => {
    const [data, SetData] = useState({
        sent: { month: 0, day: 0, hour: 0, minute: 0, second: 0 },
        received: { month: 0, day: 0, hour: 0, minute: 0, second: 0 }
    })

    useEffect(() => {
        const updateData = () => {
            window['VisualCronMessages'] && SetData(window['VisualCronMessages'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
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
    )
}