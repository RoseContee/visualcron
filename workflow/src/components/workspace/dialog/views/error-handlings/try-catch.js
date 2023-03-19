import React, { useEffect, useState } from 'react'
import Select from '../../components/select'
import Activity from './try-catch-activity'
import { exceptions as Exceptions } from '../../../../../lib/constants'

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

    const onAddNewCatch = value => {
        if (value && value !== 'Browse for Types...') {
            data.AddNewCatch(value)
            setCatches(Array.from(data.catches))
            setActive(data.catches.length)
            setExceptions(exceptions.filter(el => el !== value))
        }
        setAddNew(false)
    }

    const onUpdateExceptionName = (index, name) => {
        data.UpdateExceptionName(index, name)
        setCatches(Array.from(data.catches))
    }

    const onAddActivity = (which, where, control) => {
        data.AddActivity(which, where, control)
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
                onAddActivity={(where, control) => onAddActivity(0, where, control)}
            />
            <p className="fw-bold m-0">Catches</p>
            <hr className="my-0" />
            {
                catches.map((el, index) => (
                    <Activity key={index} type={el.exception} name={el.name}
                        active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateName={name => onUpdateExceptionName(index, name)}
                        onAddActivity={(where, control) => onAddActivity(index + 1, where, control)}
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
                <div className="d-flex align-items-center my-1">
                    <label className="me-2">Exception</label>
                    
                    <Select className="w-50"
                        autoFocus={true}
                        options={exceptions}
                        onBlur={value => onAddNewCatch(value)}
                    />
                </div>
            }
            <hr className="mt-0 mb-3" />
            <Activity type="Finally"
                active={active === catches.length + 1}
                activity={finallyActivity}
                onActivate={() => setActive(catches.length + 1)}
                onAddActivity={(where, control) => onAddActivity(catches.length + 1, where, control)}
            />
        </>
    )
}