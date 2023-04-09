import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../store'
import {
    IViewProps, VisualcronRoles, IVisualcronRolesData
} from '../../../lib/decks'


const Roles: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronRoles,
        [data, setData] = useState(_deck.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setData(store.getState().decks.VisualcronRoles as IVisualcronRolesData)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div className="p-1">
            {
                data.map((role, index) => (
                    <span key={index} className="role">{ role }</span>
                ))
            }
        </div>
    )
}
export default Roles