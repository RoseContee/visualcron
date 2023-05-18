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

    const onValChange = (value: number) => {
        setVal(value)
        onChange && onChange(value)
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