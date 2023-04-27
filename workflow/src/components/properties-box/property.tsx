import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { Base, IActionProperty } from '../../lib/actions'


interface Props {
    action: Base,
    property: IActionProperty
}

const Property: FC<Props> = (
    { action, property }: Props
): ReactElement => {
    const [value, setValue] = useState(property.default)

    useEffect(() => {
        setValue(property.default)
    }, [action, property])

    const onChange = (value: any) => {
        setValue(value)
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