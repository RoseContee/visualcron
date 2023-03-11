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
        <>
            <div className="input-group mb-2">
                <span className="input-group-text pe-1">Expression</span>
                <input type="text" className="form-control" placeholder="Enter a VB expression" />
            </div>
            <div className="d-flex justify-content-between">
                <p className="m-0">Default</p>
                <span className="text-holder">Add an activity</span>
            </div>
            <hr className="my-0" />
            <div className="text-holder">Add new case</div>
        </>
    )
}