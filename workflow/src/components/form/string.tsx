import React, { FC, ReactElement, useState } from 'react'


interface Props {
    className?: string,
    placeholder?: string,
    value?: string,
    onChange?: Function
}

const String: FC<Props> = (
    { className, placeholder, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(value || '')

    const onValChange = (value: string) => {
        setVal(value)
        onChange && onChange(value)
    }

    return (
        <input type="text"
            className={`form-control ${className || ''}`}
            placeholder={placeholder}
            value={val}
            onChange={e => onValChange(e.target.value)}
        />
    )
}

export default String