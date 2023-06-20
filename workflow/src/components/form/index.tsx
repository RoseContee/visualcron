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
    className?: string
    placeholder?: string
    property?: IPropertyType | null
    value?: any
    onChange?: Function
}

const Form: FC<Props> = (
    { className, placeholder, property, value, onChange }: Props
): ReactElement => {
    if (property) {
        if (property.type === 'additional') {
            return <Additional />
        } else if (property.type === 'checkbox') {
            return (
                <Checkbox className={className}
                    value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'combobox') {
            return (
                <ComboBox className={className}
                    placeholder={placeholder}
                    datalist={property.values}
                    value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'keys') {
            return (
                <Keys className={className}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'multiline') {
            return (
                <Multiline className={className}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'number') {
            return (
                <Number className={className}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )
        } else if (property.type === 'enum') {
            return (
                <Select className={className}
                    options={property.values}
                    value={value}
                    onChange={onChange}
                />
            )
        }
    }
    return (
        <String className={className}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
    )
}

export {
    Additional, Checkbox, ComboBox, Keys,
    Multiline, Number, Select, String
}
export default Form