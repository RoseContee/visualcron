import React, { FC, ReactElement } from 'react'
import Additional from './additional'
import Checkbox from './checkbox'
import ComboBox from './combo-box'
import Keys from './keys'
import Multiline from './multiline'
import Number from './number'
import Select from './select'
import String from './string'
import { IPropertyType } from '../../lib/actions'

interface Props {
    placeholder?: string
    property?: IPropertyType | null
    value?: any
    onChange?: Function
}

const Form: FC<Props> = (
    { placeholder, property, value, onChange }: Props
): ReactElement => {
    if (property) {
        if (property.type === 'additional') {
            return <Additional />
        } else if (property.type === 'checkbox') {
            return (
                <Checkbox value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'combobox') {
            return (
                <ComboBox value={value}
                    placeholder={placeholder}
                    datalist={property.values}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'keys') {
            return (
                <Keys value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'multiline') {
            return (
                <Multiline value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'number') {
            return (
                <Number value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'enum') {
            return (
                <Select value={value}
                    options={property.values}
                    onChange={onChange}
                />
            )
        }
    }
    return (
        <String value={value}
            placeholder={placeholder}
            onChange={onChange}
        />
    )
}

export {
    Additional, Checkbox, ComboBox, Keys,
    Multiline, Number, Select, String
}
export default Form