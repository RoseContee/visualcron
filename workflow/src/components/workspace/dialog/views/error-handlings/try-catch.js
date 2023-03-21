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

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.try, data.finally, data.catches])

    const resetLayout = () => {
        setTryActivity(data.try)
        setFinallyActivity(data.finally)
        setCatches(data.catches)
    }

    const onAddNewCatch = value => {
        if (value && value !== 'Browse for Types...') {
            data.AddNewCatch(value)
            resetLayout()
            setExceptions(exceptions.filter(el => el !== value))
            setActive(data.catches.length)
        }
        setAddNew(false)
    }

    const onUpdateExceptionName = (index, name) => {
        data.UpdateExceptionName(index, name)
    }

    const onAddActivity = (which, where, control) => {
        data.AddActivity(which, where, control)
    }

    return (
        <>
            <Activity type="Try"
                active={active === 0}
                activity={tryActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where, control) => onAddActivity(0, where, control)}
            />
            <p className="fw-bold border-bottom m-0 mt-2">Catch</p>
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
                addNew ?
                <div className="d-flex align-items-center my-1">
                    <label className="me-2">Exception</label>
                    <Select className="w-50"
                        autoFocus={true}
                        options={exceptions}
                        value={exceptions[0]}
                        onBlur={value => onAddNewCatch(value)}
                    />
                </div>
                :
                <div className="text-link"
                    onClick={() => setAddNew(true)}
                >
                    Add New Case
                </div>
            }
            <hr className="mt-0 mb-2" />
            <Activity type="Finally"
                active={true}
                activity={finallyActivity}
                onAddActivity={(where, control) => onAddActivity(catches.length + 1, where, control)}
            />
        </>
    )
}