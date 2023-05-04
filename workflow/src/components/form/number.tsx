import React, { FC, ReactElement, useEffect, useState } from 'react'


interface Props {
    className?: string,
    placeholder?: string,
    value?: number,
    onChange?: Function
}

const Number: FC<Props> = (
    { className, placeholder, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(value)

    useEffect(() => {
        setVal(value)
        // eslint-disable-next-line
    }, [value])

    useEffect(() => {
        onChange && onChange(val)
        // eslint-disable-next-line
    }, [val])

    const onValChange = (value: number) => {
        setVal(value)
    }

    return (
        <input type="number"
            className={`form-control ${className || ''}`}
            placeholder={placeholder}
            value={val}
            onChange={e => onValChange(+e.target.value)}
        />
    )
}

export default Number