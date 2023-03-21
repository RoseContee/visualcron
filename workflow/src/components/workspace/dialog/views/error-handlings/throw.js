import React from 'react'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    return (
        <div className="input-group">
            <span className="input-group-text pe-1">Exception:</span>
            <input type="text" className="form-control" placeholder="Enter a VB expression" />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}