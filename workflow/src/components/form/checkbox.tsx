import React, { FC, ReactElement, useState } from 'react'


interface Props {
    className?: string,
    placeholder?: string,
    value?: boolean,
    onChange?: Function
}

const Checkbox: FC<Props> = (
    { className, placeholder, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(value)

    const onValChange = (value: boolean) => {
        setVal(value)
        onChange && onChange(value)
    }

    return (
        <div className={`form-check justify-content-center ${className || ''}`}>
            <input type="checkbox"
                className="form-check-input"
                placeholder={placeholder}
                checked={val}
                onChange={e => onValChange(e.target.checked)}
            />
        </div>
    )
}

export default Checkbox