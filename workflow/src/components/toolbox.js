import React, {} from 'react'
import toolbox from '../lib/toolbox'

import icon from '../assets/images/icons/controls/if.png'

export default () => {
    return (
        <div className="toolbox-container">
            <ul className="toolbox-group-container">
                <li className="toolbox-group">
                    <p>Conditions</p>
                    <ul className="toolbox-item-container">
                        <li className="toolbox-item">
                            <p>
                                <img src={icon} alt="If" />
                                <span className="ps-1">If (simple)</span>
                            </p>
                        </li>
                        <li className="toolbox-item">
                            <p>
                                <img src={icon} alt="If" />
                                <span className="ps-1">Switch</span>
                            </p>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
    )
}