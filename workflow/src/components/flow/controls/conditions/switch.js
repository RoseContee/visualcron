import React, { useRef, useState } from 'react'
import CollapsedView from '../collapsed'
import Case from './switch-case'

export default function App({ control, collapsed }) {
    const caseRef = useRef(),
        [active, setActive] = useState(-1),
        [cases, setCases] = useState(control.cases),
        [addNew, setAddNew] = useState(false)

    const onKeyDown = e => {
        if (e.keyCode === 13) {
            const value = caseRef.current.value
            if (value) {
                control.AddNewCase(value)
                setCases(Array.from(control.cases))
                setActive(control.cases.length)
            }
            setAddNew(false)
        }
    }

    const onUpdateValue = (index, value) => {
        control.UpdateCaseValue(index, value)
        setCases(Array.from(control.cases))
    }

    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <div className="input-group mb-3">
                <span className="input-group-text pe-1">Expression</span>
                <input type="text" className="form-control" placeholder="Enter a VB expression" />
            </div>
            <Case default_value={true} activity={control.default}
                active={active === 0} onActivate={() => setActive(0)}
            />
            {
                cases.map((el, index) => (
                    <Case key={index} value={el.value} activity={el.activity}
                        active={active === index + 1} onActivate={() => setActive(index + 1)}
                        onUpdateValue={value => onUpdateValue(index, value)}
                    />
                ))
            }
            {
                !addNew ?
                <div className="text-holder"
                    onClick={() => setAddNew(true)}
                >
                    Add new case
                </div>
                :
                <div className="d-flex align-items-center mt-1">
                    <label className="me-1">Case value</label>
                    <input type="text" className="case-control"
                        autoComplete="off" list="cases-value"
                        ref={caseRef} autoFocus={true}
                        onBlur={() => setAddNew(false)}
                        onKeyDown={onKeyDown}
                    />
                </div>
            }
        </>
    )
}