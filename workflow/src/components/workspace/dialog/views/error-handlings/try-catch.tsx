import React, { FC, ReactElement, useEffect, useState } from 'react'
import Select from '../../components/select'
import Activity from './try-catch-activity'
import {
    Base, ErrorHandlingTryCatch,
    IBlockAreaIndex
} from '../../../../../lib/control'
import { EXCEPTIONS } from '../../../../../lib/constants'

interface Props {
    control: Base
}

const TryCatch: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ErrorHandlingTryCatch,
        data = ctrl.data,
        [tryActivity, setTryActivity] = useState(data.try),
        [finallyActivity, setFinallyActivity] = useState(data.finally),
        [catches, setCatches] = useState(data.catches),
        [exceptions, setExceptions] = useState(EXCEPTIONS),
        [active, setActive] = useState(0),
        [addNew, setAddNew] = useState(false)

    useEffect(() => {
        const init = () => {
            let exceptions = Array.from(EXCEPTIONS)
            data.catches.map((el: {exception: string, name: string, activity: Base | null}) => {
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

    const onAddNewCatch = (value: string) => {
        if (value && value !== 'Browse for Types...') {
            ctrl.AddNewCatch(value)
            resetLayout()
            setExceptions(exceptions.filter(el => el !== value))
            setActive(data.catches.length)
        }
        setAddNew(false)
    }

    const onUpdateExceptionName = (index: number, name: string) => {
        ctrl.UpdateExceptionName(index, name)
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(which, where, activity)
    }

    return (
        <>
            <Activity control={ctrl}
                type="Try"
                active={active === 0}
                activity={tryActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(0, where, activity)
                }}
            />
            <p className="fw-bold border-bottom m-0 mt-2">Catch</p>
            {
                catches.map((el: {exception: string, name: string, activity: Base | null}, index: number) => (
                    <Activity key={index}
                        control={ctrl}
                        type={el.exception}
                        name={el.name}
                        active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateName={(name: string) => onUpdateExceptionName(index, name)}
                        onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                            onAddActivity(index + 1, where, activity)
                        }}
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
                        onBlur={(value: string) => onAddNewCatch(value)}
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
            <Activity control={ctrl}
                type="Finally"
                active={true}
                activity={finallyActivity}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(catches.length + 1, where, activity)
                }}
            />
        </>
    )
}
export default TryCatch