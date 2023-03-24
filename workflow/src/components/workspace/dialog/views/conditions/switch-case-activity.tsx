import React, { FC, ReactElement, useEffect, useState } from 'react'
import ComboBox from '../../components/combo-box'
import BlockArea from '../../components/block-area'
import { BaseClass } from '../../../../../lib/control'
import { CASES } from '../../../../../lib/constants'

interface Props {
    control: BaseClass, value?: string, active?: boolean, activity: BaseClass | null,
    onActivate?: Function, onUpdateCaseValue?: Function, onAddActivity?: Function, existsCaseValue?: Function
}

const SwitchCaseActivity: FC<Props> = (
    {control, value, active, activity, onActivate, onUpdateCaseValue, onAddActivity, existsCaseValue}: Props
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
                    <div className={`d-flex align-items-center ${active ? 'my-1' : ''}`}>
                        <span className="text-muted me-2">Case</span>
                        {
                            active ?
                            <ComboBox autoFocus={true} forceFocus={focus}
                                datalist={CASES}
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
                <BlockArea control={control}
                    activity={activity}
                    onAdd={onAddActivity}
                />
            }
        </div>
    )
}
export default SwitchCaseActivity