import React, { FC, ReactElement, useEffect, useState } from 'react'


interface Props {
    className?: string,
    value?: boolean,
    onChange?: Function
}

const Checkbox: FC<Props> = (
    { className, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(!!value)

    useEffect(() => {
        setVal(!!value)
        // eslint-disable-next-line
    }, [value])

    useEffect(() => {
        onChange && onChange(val)
        // eslint-disable-next-line
    }, [val])

    const onValChange = (value: boolean) => {
        setVal(value)
    }

    return (
        <div className={`form-check justify-content-center ${className || ''}`}>
            <input type="checkbox"
                className="form-check-input"
                checked={val}
                onChange={e => onValChange(e.target.checked)}
            />
        </div>
    )
}

export default Checkbox