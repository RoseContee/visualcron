import React from 'react'

import icon from '../../assets/images/icons/controls/sequence.png'

export default () => {
    return (
        <div className="main-flow">
            <div className="control">
                <div className="control-header">
                    <img src={icon} alt="Sequence" />
                    <span className="control-title">Sequence</span>
                </div>
                <div className="control-body">
                    <div className="drop-activity">
                        Drop activity here
                    </div>
                </div>
            </div>
        </div>
    )
}