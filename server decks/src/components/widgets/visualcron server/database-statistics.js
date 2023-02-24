import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState({
        insert: { second: 0, minute: 0, hour: 0, day: 0 },
        select: { second: 0, minute: 0, hour: 0, day: 0 },
        update: { second: 0, minute: 0, hour: 0, day: 0 },
        delete: { second: 0, minute: 0, hour: 0, day: 0 }
    })

    useEffect(() => {
        const updateData = () => {
            window['VisualCronDatabase'] && SetData(window['VisualCronDatabase'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <table className="table-bordered w-100">
            <thead>
                <tr>
                    <th>Query</th>
                    <th>Second</th>
                    <th>Minute</th>
                    <th>Hour</th>
                    <th>Day</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>INSERT</td>
                    <td>{ data.insert.second }</td>
                    <td>{ data.insert.minute }</td>
                    <td>{ data.insert.hour }</td>
                    <td>{ data.insert.day }</td>
                </tr>
                <tr>
                    <td>SELECT</td>
                    <td>{ data.select.second }</td>
                    <td>{ data.select.minute }</td>
                    <td>{ data.select.hour }</td>
                    <td>{ data.select.day }</td>
                </tr>
                <tr>
                    <td>UPDATE</td>
                    <td>{ data.update.second }</td>
                    <td>{ data.update.minute }</td>
                    <td>{ data.update.hour }</td>
                    <td>{ data.update.day }</td>
                </tr>
                <tr>
                    <td>DELETE</td>
                    <td>{ data.delete.second }</td>
                    <td>{ data.delete.minute }</td>
                    <td>{ data.delete.hour }</td>
                    <td>{ data.delete.day }</td>
                </tr>
                <tr>
                    <td>Total</td>
                    <td>
                        {
                            data.insert.second + data.select.second + data.update.second + data.delete.second
                        }
                    </td>
                    <td>
                        {
                            data.insert.minute + data.select.minute + data.update.minute + data.delete.minute
                        }
                    </td>
                    <td>
                        {
                            data.insert.hour + data.select.hour + data.update.hour + data.delete.hour
                        }
                    </td>
                    <td>
                        {
                            data.insert.day + data.select.day + data.update.day + data.delete.day
                        }
                    </td>
                </tr>
            </tbody>
        </table>
    )
}