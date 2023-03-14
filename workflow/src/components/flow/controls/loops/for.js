import React from 'react'
import DropActivity from '../drop-activity'
import CollapsedView from '../collapsed'

import IconVariables from '../../../../assets/images/icons/variables.png'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <div className="py-2">
            <div className="row">
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">For X:</span>
                        <input type="text" className="form-control for-control" />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">For Y:</span>
                        <input type="text" className="form-control for-control" />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="input-group mb-2">
                        <span className="input-group-text pe-1">Step:</span>
                        <input type="text" className="form-control for-control" />
                        <div className="input-group-text ps-1">
                            <span className="button">
                                <img src={IconVariables} className="icon" alt="Variables" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <p className="mb-2">Body:</p>
            <div className="activity-frame">
                <DropActivity className="py-3" hover={false} label={true}
                    placeholder="Drop Sequence Here"
                />
            </div>
        </div>
    )
}