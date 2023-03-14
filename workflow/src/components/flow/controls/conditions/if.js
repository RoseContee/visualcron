import React from 'react'
import DropActivity from '../drop-activity'
import CollapsedView from '../collapsed'
import { operators, types } from '../../../../lib/data-type'

import IconVariables from '../../../../assets/images/icons/variables.png'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Left operand:</span>
                <input type="text" className="form-control" />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Operator:</span>
                <select className="form-control">
                    {
                        operators.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Right operand:</span>
                <input type="text" className="form-control" />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Type:</span>
                <select className="form-control">
                    {
                        types.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
            </div>
            <div className="row">
                <div className="col-6">
                    <p className="text-center m-0">Then:</p>
                    <div className="activity-frame">
                        <DropActivity className="py-3" hover={false} label={true} />
                    </div>
                </div>
                <div className="col-6">
                    <p className="text-center m-0">Else:</p>
                    <div className="activity-frame">
                        <DropActivity className="py-3" hover={false} label={true} />
                    </div>
                </div>
            </div>
        </div>
    )
}