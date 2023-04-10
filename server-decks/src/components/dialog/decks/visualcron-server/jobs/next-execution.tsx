import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronNextExecution, IVisualcronNextExecutionData
} from '../../../../../lib/decks'


const NextExecution: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronNextExecution,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronNextExecution as IVisualcronNextExecutionData)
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
                        <th>Next execution</th>
                        <th>Job name</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((execution, index) => (
                            <tr key={index}>
                                <td>{ execution.nextExecution }</td>
                                <td>{ execution.name }</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default NextExecution