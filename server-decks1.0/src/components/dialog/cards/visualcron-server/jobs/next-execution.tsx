import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronNextExecution
} from '../../../../../lib/cards'


const NextExecution: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronNextExecution,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronNextExecution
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