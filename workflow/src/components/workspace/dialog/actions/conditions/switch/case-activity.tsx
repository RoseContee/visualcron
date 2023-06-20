import React, { FC, ReactElement, useEffect, useState } from 'react'
import { ComboBox } from '../../../../../form'
import BlockArea from '../../../components/block-area'
import { Action, PropertiesService } from '../../../../../../services'


interface Props {
    action: Action, value?: string, active?: boolean, activity: Action | null,
    onActivate?: Function, onUpdateCaseValue?: Function, onAddActivity?: Function,
    onContextMenu?: Function, existsCaseValue?: Function
}

const SwitchCaseActivity: FC<Props> = (
    {
        action, value, active, activity,
        onActivate, onUpdateCaseValue, onAddActivity, onContextMenu, existsCaseValue
    }: Props
): ReactElement => {
    const [caseValue, setCaseValue] = useState(value),
        [focus, setFocus] = useState(false)
    let prevValue = value

    useEffect(() => {
        if (!active) setCaseValue(prevValue)
        // eslint-disable-next-line
    }, [active])

    const onValueChange = (value: string) => {
        if (!value) value = '(empty)'
        if (existsCaseValue && existsCaseValue(value)) return setFocus(true)
        prevValue = value
        setCaseValue(value)
        if (onUpdateCaseValue) onUpdateCaseValue(value)
    }

    return (
        <div className={!active ? 'border-bottom' : ''}>
            <div className="d-flex align-items-center justify-content-between"
                onClick={() => !active && onActivate && onActivate()}
            >
                {
                    value ?
                    <div className={
                        'd-flex align-items-center'
                        + (active ? ' my-1' : '')
                    }>
                        <span className="text-muted me-2">Case</span>
                        {
                            active ?
                            <ComboBox className="w-50"
                                autoFocus={true} forceFocus={focus}
                                datalist={PropertiesService.CASES}
                                value={caseValue}
                                onChange={onValueChange}
                                onForceFocused={() => setFocus(false)}
                            />
                            :
                            <p className="m-0">{ caseValue }</p>
                        }
                    </div>
                    :
                    <p className="m-0">Default</p>
                }
                {
                    !active &&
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

export default SwitchCaseActivity