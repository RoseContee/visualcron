import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { Base, IPropertyType } from '../../lib/actions'
import store, { updatingProperty } from '../../store'


interface Props {
    root: Base
    property: IPropertyType
}

const Property: FC<Props> = (
    { root, property }: Props
): ReactElement => {
    const action = root.Search(store.getState().actions.selectedAction) as Base,
        [value, setValue] = useState<any>(action?.props[property.name])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'flow' && updating.which === property.name) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [property])

    const resetLayout = () => {
        const action = root.Search(store.getState().actions.selectedAction) as Base
        if (action) {
            if (action.props[property.name] === undefined) {
                action.props[property.name] = property.default
            }
            setValue(action.props[property.name])
        }
    }

    const onChange = (value: any) => {
        const action = root.Search(store.getState().actions.selectedAction) as Base
        if (action) action.props[property.name] = value
        setValue(value)
        updatingProperty({
            where: 'property',
            which: property.name
        })
    }

    return (
        <div className="row">
            <div className="col-6">
                { property.title }
            </div>
            <div className="col-6">
                <Form property={property}
                    value={value}
                    onChange={onChange}
                />
            </div>
        </div>
    )
}

export default Property