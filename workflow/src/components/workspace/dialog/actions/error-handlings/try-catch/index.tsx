import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Select } from '../../../../../form'
import Activity from './activity'
import {
    Base, ErrorHandlingTryCatch,
    IDialogProps, IBlockAreaIndex
} from '../../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../../store'
import { EXCEPTIONS } from '../../../../../../lib/constants'
import { newActionFromJSON } from '../../../../../../lib/utils'


const TryCatch: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ErrorHandlingTryCatch,
        props = act.props,
        [tryActivity, setTryActivity] = useState(props.try),
        [finallyActivity, setFinallyActivity] = useState(props.finally),
        [catches, setCatches] = useState(props.catches),
        [exceptions, setExceptions] = useState(EXCEPTIONS),
        [active, setActive] = useState(0),
        [addNew, setAddNew] = useState(false),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const init = () => {
            let exceptions = Array.from(EXCEPTIONS)
            props.catches.map((el: {exception: string, name: string, activity: Base | null}) => {
                return exceptions = exceptions.filter(e => e !== el.exception)
            })
            setExceptions(exceptions)
        }
        init()
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedParent = store.getState().actions.selectedParent,
                copyingAction = JSON.parse(JSON.stringify(store.getState().actions.copyingAction))
            if (store.getState().actions.pastingAction
                && selectedParent
                && selectedParent.guid === action.guid
                && copyingAction
            ) {
                pastingAction(false)
                const which = selectedParent.which as number,
                    where = selectedParent.where as IBlockAreaIndex
                onAddActivity(which, where, newActionFromJSON(copyingAction))
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setTryActivity(props.try)
        setFinallyActivity(props.finally)
        setCatches(props.catches)
    }

    const onAddNewCatch = (value: string) => {
        if (value && value !== 'Browse for Types...') {
            act.AddNewCatch(value)
            act.ForceRendering()
            setExceptions(exceptions.filter(el => el !== value))
            setActive(props.catches.length)
        }
        setAddNew(false)
    }

    const onUpdateExceptionName = (index: number, name: string) => {
        act.UpdateExceptionName(index, name)
    }

    const onContextMenu = (which: number, where: IBlockAreaIndex) => {
        selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(which, where, activity)
        act.ForceRendering()
    }

    return (
        <>
            <Activity action={act}
                type="Try"
                active={active === 0}
                activity={tryActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(0, where, activity)
                }}
                onContextMenu={(where: IBlockAreaIndex) => {
                    onContextMenu(0, where)
                }}
            />
            <p className="fw-bold border-bottom m-0 mt-2">Catch</p>
            {
                catches.map((el: {exception: string, name: string, activity: Base | null}, index: number) => (
                    <Activity key={index}
                        action={act}
                        type={el.exception}
                        name={el.name}
                        active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateName={(name: string) => onUpdateExceptionName(index, name)}
                        onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                            onAddActivity(index + 1, where, activity)
                        }}
                        onContextMenu={(where: IBlockAreaIndex) => {
                            onContextMenu(index + 1, where)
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
            <Activity action={act}
                type="Finally"
                active={true}
                activity={finallyActivity}
                onAddActivity={(where: IBlockAreaIndex, activity: Base) => {
                    onAddActivity(catches.length + 1, where, activity)
                }}
                onContextMenu={(where: IBlockAreaIndex) => {
                    onContextMenu(catches.length + 1, where)
                }}
            />
        </>
    )
}

export default TryCatch