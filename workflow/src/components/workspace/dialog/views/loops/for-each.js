import React from 'react'
import DropActivity from '../../components/drop-activity'
import { fieldSeparators, lineBreaks } from '../../../../../lib/constants'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ data }) {
    return (
        <div className="py-2">
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">For each row x in:</span>
                <input type="text" className="form-control" />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
                <div className="input-group-text px-2">Use column:</div>
                <input type="text" className="px-1" />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Field separator:</span>
                <select className="form-control px-0">
                    {
                        fieldSeparators.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
                <div className="input-group-text px-2">Text qualifier:</div>
                <input type="text" className="form-control" />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
                </div>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Line break:</span>
                <select className="form-control px-0">
                    {
                        lineBreaks.map((el, index) => (
                            <option key={index} value={el}>{ el }</option>
                        ))
                    }
                </select>
                <div className="input-group-text px-2">Start row:</div>
                <input type="text" className="form-control" />
                <div className="input-group-text ps-1">
                    <span className="button">
                        <img src={IconVariables} className="icon" alt="Variables" />
                    </span>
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