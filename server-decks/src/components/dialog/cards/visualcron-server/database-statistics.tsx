import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../store'
import {
    IViewProps, VisualcronDatabase
} from '../../../../lib/cards'


const DatabaseStatistics: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronDatabase,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronDatabase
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
        </div>
    )
}
export default DatabaseStatistics