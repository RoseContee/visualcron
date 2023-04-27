import React, { FC, ReactElement, useEffect, useState } from 'react'
import Checkbox from './checkbox'
import ComboBox from './combo-box'
import Number from './number'
import Select from './select'
import String from './string'
import { IActionProperty } from '../../lib/actions'

interface Props {
    property: IActionProperty,
    value: any,
    onChange: Function
}

const Form: FC<Props> = (
    { property, value, onChange }: Props
): ReactElement => {
    if (property.type == 'string') {
        return <String value={value} />
    }
    if (property.type == 'number') {
        return <Number value={value} />
    }
    if (property.type == 'checkbox') {
        return <Checkbox checked={value} />
    }
    if (property.type == 'enum' && property.values) {
        return <Select value={value} options={property.values} />
    }
    if (property.type == 'combobox' && property.values) {
        return <ComboBox value={value} datalist={property.values} />
    }
    return (
        <></>
    )
}

export default Form
export {
    Checkbox, ComboBox, Number, Select, String
}