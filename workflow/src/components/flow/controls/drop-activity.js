import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'

export default function App({ className, style, hover = true, label }) {
    return (
        <div className={`drop-activity ${className ? className : ''}`} style={style}>
            {
                hover &&
                <div className="hover-area">
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                    <p className="bg-white py-1 m-0" />
                    <p className="m-0"><FontAwesomeIcon icon={faCaretDown} size="2x" /></p>
                </div>
            }
            {
                label &&
                <div className="text-holder">
                    Drop activity here
                </div>
            }
        </div>
    )
}