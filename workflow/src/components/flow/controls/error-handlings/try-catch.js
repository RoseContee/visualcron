import React, { useEffect, useRef, useState } from 'react'
import CollapsedView from '../collapsed'
import Activity from './try-catch-activity'
import { exceptions as Exceptions } from '../../../../lib/data-type'

export default function App({ control, collapsed }) {
    const exceptionRef = useRef(),
        [active, setActive] = useState(0),
        [catches, setCatches] = useState(control.catches),
        [exceptions, setExceptions] = useState(Exceptions),
        [addNew, setAddNew] = useState(false)

    useEffect(() => {
        const init = () => {
            let exceptions = Array.from(Exceptions)
            control.catches.map(el => {
                return exceptions = exceptions.filter(e => e !== el.exception)
            })
            setExceptions(exceptions)
        }
        init()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onBlur = () => {
        const value = exceptionRef.current.value
        if (value && value !== 'Browse for Types...') {
            control.AddNewCatch(value)
            setCatches(Array.from(control.catches))
            setActive(control.catches.length)
            let e = Array.from(exceptions)
            e = e.filter(el => el !== value)
            setExceptions(e)
        }
        setAddNew(false)
    }

    const onUpdateName = (index, name) => {
        control.UpdateCatchName(index, name)
        setCatches(Array.from(control.catches))
    }

    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <Activity which="Try"
                active={active === 0} onActivate={() => setActive(0)}
            />
            <p className="text-dark fw-bold m-0">Catches</p>
            <hr className="my-0" />
            {
                catches.map((el, index) => (
                    <Activity key={index} which={el.exception} name={el.name}
                        active={active === index + 1} onActivate={() => setActive(index + 1)}
                        onUpdateName={name => onUpdateName(index, name)}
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
                <div className="d-flex align-items-center">
                    <label className="me-2">Exception</label>
                    <select className="exception-control"
                        ref={exceptionRef} autoFocus={true}
                        onBlur={onBlur}
                    >
                        <option value=""></option>
                        {
                            exceptions.map((el, index) => (
                                <option key={index} value={el}>{ el }</option>
                            ))
                        }
                    </select>
                </div>
            }
            <hr className="mt-0 mb-3" />
            <Activity which="Finally"
                active={active === catches.length + 1} onActivate={() => setActive(catches.length + 1)}
            />
        </>
    )
}