import React, { useRef, useState } from 'react'
import CollapsedView from '../collapsed'
import Activity from './try-catch-activity'

export default function App({ control, collapsed }) {
    const [active, setActive] = useState(0),
        [catches, setCatches] = useState(control.catches),
        [addNew, setAddNew] = useState(false)

    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <Activity which="Try"
                active={active === 0} onActivate={() => setActive(0)}
            />
            <hr className="my-0" />
            <p className="text-dark fw-bold m-0">Catches</p>
            <hr className="my-0" />
            <div className="text-holder" onClick={() => setAddNew(true)}>Add new case</div>
            <hr className="mt-0 mb-3" />
            <Activity which="Finally"
                active={active === catches.length + 1} onActivate={() => setActive(catches.length + 1)}
            />
        </>
    )
}