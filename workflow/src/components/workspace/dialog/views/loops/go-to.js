import React from 'react'
import Select from '../../components/select'

export default function App({ data }) {
    return (
        <>
            <div className="input-group">
                <span className="input-group-text pe-1">Label:</span>
                <Select className="form-control border-0 p-0"
                    options={[]}
                />
            </div>
        </>
    )
}