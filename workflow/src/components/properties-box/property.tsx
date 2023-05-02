import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { Base, IPropertyType } from '../../lib/actions'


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
        if (!action.props[property.name] === undefined) action.props[property.name] = property.default
        setValue(action.props[property.name])
    }, [action, action.props, action.updated, property])

    const onChange = (value: any) => {
        setValue(value)
        action.props[property.name] = value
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