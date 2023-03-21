import React, { useEffect, useState } from 'react'
import Select from '../../components/select'

export default function App({ control }) {
    const data = control.data,
        [label, setLabel] = useState(data.label)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setLabel(data.label)
    }

    const onLabelChange = label => {
        control.UpdateLabel(label)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Label:</span>
            <Select className="form-control border-0 p-0"
                options={[]}
                value={label} onChange={onLabelChange}
            />
        </div>
    )
}