import React, { FC, ReactElement, useEffect, useState } from 'react'
import { Select } from '../../../../../form'
import Activity from './activity'
import { useAppSelector } from '../../../../../../store'
import { getRendering } from '../../../../../../store/settings'
import {
    getCopyingAction, getPastingAction, getSelectedParent
} from '../../../../../../store/action'
import {
    Action, ErrorHandlingTryCatch,
    ActionService, PropertiesService
} from '../../../../../../services'
import {
    IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../../types'


const TryCatch: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ErrorHandlingTryCatch,
        props = act.props,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        pastingAction = useAppSelector(getPastingAction),
        [tryActivity, setTryActivity] = useState(props.try),
        [finallyActivity, setFinallyActivity] = useState(props.finally),
        [catches, setCatches] = useState(props.catches),
        [exceptions, setExceptions] = useState<Array<string>>([]),
        [active, setActive] = useState(0),
        [addNew, setAddNew] = useState(false)

    useEffect(() => {
        const init = () => {
            let exceptions = Array.from(PropertiesService.EXCEPTIONS)
            props.catches.map(el => {
                return exceptions = exceptions.filter(e => e !== el.exception)
            })
            setExceptions(exceptions)
        }
        init()
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        if (pastingAction && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.pasteAction(false)
            const which = selectedParent.which as number,
                where = selectedParent.where as IBlockAreaIndex
            onAddActivity(which, where, ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [pastingAction])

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
            setExceptions(exceptions.filter(el => el !== value))
            setActive(props.catches.length)
        }
        setAddNew(false)
    }

    const onUpdateExceptionName = (index: number, name: string) => {
        act.UpdateExceptionName(index, name)
    }

    const onContextMenu = (which: number, where: IBlockAreaIndex) => {
        ActionService.selectParent({
            guid: action.guid,
            which: which,
            where: where
        })
    }

    const onAddActivity = (which: number, where: IBlockAreaIndex, activity: Action) => {
        act.AddActivity(which, where, activity)
    }

    return (
        <>
            <Activity action={act}
                type="Try"
                active={active === 0}
                activity={tryActivity}
                onActivate={() => setActive(0)}
                onAddActivity={(where: IBlockAreaIndex, activity: Action) => {
                    onAddActivity(0, where, activity)
                }}
                onContextMenu={(where: IBlockAreaIndex) => {
                    onContextMenu(0, where)
                }}
            />
            <p className="fw-bold border-bottom m-0 mt-2">Catch</p>
            {
                catches.map((el, index) => (
                    <Activity key={index}
                        action={act}
                        type={el.exception}
                        name={el.name}
                        active={active === index + 1}
                        activity={el.activity}
                        onActivate={() => setActive(index + 1)}
                        onUpdateName={(name: string) => {
                            onUpdateExceptionName(index, name)
                        }}
                        onAddActivity={(where: IBlockAreaIndex, activity: Action) => {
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
                        onBlur={(value: string) => {
                            onAddNewCatch(value)
                        }}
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
                onAddActivity={(where: IBlockAreaIndex, activity: Action) => {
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