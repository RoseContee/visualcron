import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { Base, IPropertyType } from '../../lib/actions'
import store, { setUpdatingProperty } from '../../store'


interface Props {
    action: Base
    property: IPropertyType
}

const Property: FC<Props> = (
    { action, property }: Props
): ReactElement => {
    if (action.props[property.name] === undefined) action.props[property.name] = property.default
    const [value, setValue] = useState(action.props[property.name])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'flow' && updating.which === property.name) {
                resetLayout()
                setUpdatingProperty(null)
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
    }, [action, action.props, property])

    const resetLayout = () => {
        if (action.props[property.name] === undefined) action.props[property.name] = property.default
        setValue(action.props[property.name])
    }

    const onChange = (value: any) => {
        action.props[property.name] = value
        setValue(value)
        setUpdatingProperty({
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