import React, { FC, ReactElement } from 'react'
import Additional from './additional'
import Checkbox from './checkbox'
import ComboBox from './combo-box'
import Keys from './keys'
import Multiline from './multiline'
import Number from './number'
import Select from './select'
import String from './string'
import { IActionProperty } from '../../lib/actions'

interface Props {
    property: IActionProperty,
    value?: any,
    onChange?: Function
}

const Form: FC<Props> = (
    { property, value, onChange }: Props
): ReactElement => {
    if (property.type === 'additional') {
        return <Additional />
    } else if (property.type === 'checkbox') {
        return <Checkbox value={value} />
    } else if (property.type === 'combobox') {
        return <ComboBox value={value} datalist={property.values} />
    } else if (property.type === 'keys') {
        return <Keys value={value} />
    } else if (property.type === 'multiline') {
        return <Multiline value={value} />
    } else if (property.type === 'number') {
        return <Number value={value} />
    } else if (property.type === 'enum' && property.values) {
        return <Select value={value} options={property.values} />
    } else if (property.type === 'string') {
        return <String value={value} />
    }
    return (
        <></>
    )
}

export default Form
export {
    Checkbox, ComboBox, Number, Select, String
}