import React, { useEffect, useRef, useState } from 'react'
import Activity from './try-catch-activity'
import { exceptions as Exceptions } from '../../../../../lib/constants'
import controls from '../../../../../lib/control-types'

export default function App({ data }) {
    const [tryActivity, setTryActivity] = useState(data.try),
        [finallyActivity, setFinallyActivity] = useState(data.finally),
        [catches, setCatches] = useState(data.catches),
        [exceptions, setExceptions] = useState(Exceptions),
        [active, setActive] = useState(0),
        [addNew, setAddNew] = useState(false)

    useEffect(() => {
        const init = () => {
            let exceptions = Array.from(Exceptions)
            data.catches.map(el => {
                return exceptions = exceptions.filter(e => e !== el.exception)
            })
            setExceptions(exceptions)
        }
        init()
        // eslint-disable-next-line
    }, [])

    const onBlur = e => {
        const value = e.target.value
        if (value && value !== 'Browse for Types...') {
            data.AddNewCatch(value)
            setCatches(Array.from(data.catches))
            setActive(data.catches.length)
            let e = Array.from(exceptions)
            e = e.filter(el => el !== value)
            setExceptions(e)
        }
        setAddNew(false)
    }

    const onUpdateName = (index, name) => {
        data.UpdateCatchName(index, name)
        setCatches(Array.from(data.catches))
    }

    const onAddActivity = (which, where, type) => {
        const control = new controls[type](),
            activity = !which ? data.try
                        : which === data.catches.length + 1 ? data.finally
                        : data.catches[which - 1].activity
        let newActivity = control
        if (activity) {
            newActivity = new controls['Sequence']()
            if (!where) {
                newActivity.AddActivity(0, control)
                newActivity.AddActivity(1, activity)
            } else {
                newActivity.AddActivity(0, activity)
                newActivity.AddActivity(1, control)
            }
        }
        data.AddActivity(which, newActivity)
        if (!which) setTryActivity(data.try)
        else if (which === data.catches.length + 1) setFinallyActivity(data.finally)
        else setCatches(Array.from(data.catches))
    }

    return (
        <>
            <Activity type="Try"
                active={active === 0}
                activity={tryActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where, type) => onAddActivity(0, where, type)}
            />
            <p className="text-dark fw-bold m-0">Catches</p>
            <hr className="my-0" />
            {
                catches.map((el, index) => (
                    <Activity key={index} type={el.exception} name={el.name}
                        active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateName={name => onUpdateName(index, name)}
                        onAddActivity={(where, type) => onAddActivity(index + 1, where, type)}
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
                        autoFocus={true}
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
            <Activity type="Finally"
                active={active === catches.length + 1}
                activity={finallyActivity}
                onActivate={() => setActive(catches.length + 1)}
                onAddActivity={(where, type) => onAddActivity(catches.length + 1, where, type)}
            />
        </>
    )
}