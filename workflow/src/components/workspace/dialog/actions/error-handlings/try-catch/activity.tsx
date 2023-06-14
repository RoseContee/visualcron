import React, { FC, ReactElement, useState } from 'react'
import { String } from '../../../../../form'
import BlockArea from '../../../components/block-area'
import { Action } from '../../../../../../services'

import IconVariables from '../../../../../../assets/icons/variables.png'


interface Props {
    action: Action, type: string, name?: string, activity: Action | null, active: boolean,
    onActivate?: Function, onUpdateName?: Function, onAddActivity?: Function, onContextMenu?: Function
}

const TryCatchActivity: FC<Props> = (
    {
        action, type, name, activity, active,
        onActivate, onUpdateName, onAddActivity, onContextMenu
    }: Props
): ReactElement => {
    const [exceptionName, setExceptionName] = useState(name)

    const onExceptionNameChange = (name: string) => {
        setExceptionName(name)
        if (onUpdateName) onUpdateName(name)
    }

    return (
        <div className={!active ? 'border-bottom' : ''}>
            <div className={
                    'd-flex align-items-center justify-content-between'
                    + (active ? ' my-1' : '')
                }
                onClick={() => !active && onActivate && onActivate()}
            >
                <span className={['Try', 'Finally'].includes(type) ? 'fw-bold' : ''}
                    title={!['Try', 'Finally'].includes(type) ? type : ''}
                >
                    { type.split('.').pop() }
                </span>
                {
                    active ?
                    <div>
                        {
                            !['Try', 'Finally'].includes(type) &&
                            <div className="input-group">
                                <String value={exceptionName}
                                    onChange={onExceptionNameChange}
                                />
                                <div className="input-group-text form-button ms-1">
                                    <img src={IconVariables} className="icon" alt="Variables" />
                                </div>
                            </div>
                        }
                    </div>
                    :
                    <span className="text-link" title="Add an activity">
                        Add an activity
                    </span>
                }
            </div>
            {
                active &&
                <BlockArea action={action}
                    activity={activity}
                    onAdd={onAddActivity}
                    onContextMenu={onContextMenu}
                />
            }
        </div>
    )
}

export default TryCatchActivity