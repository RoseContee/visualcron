import React, { FC, ReactElement, useState } from 'react'


interface Props {
    className?: string,
    placeholder?: string,
    checked?: boolean,
    onChange?: Function
}

const Checkbox: FC<Props> = (
    { className, placeholder, checked, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(checked)

    const onValChange = (value: boolean) => {
        setVal(value)
        onChange && onChange(value)
    }

    return (
        <input type="checkbox"
            className={`form-check-input ${className || ''}`}
            placeholder={placeholder}
            checked={val}
            onChange={e => onValChange(e.target.checked)}
        />
    )
}

export default Checkbox