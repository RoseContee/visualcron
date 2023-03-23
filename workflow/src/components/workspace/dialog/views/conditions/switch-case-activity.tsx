import React, { useEffect, useState } from 'react'
import ComboBox from '../../components/combo-box'
import BlockArea from '../../components/block-area'
import { cases as caseValues } from '../../../../../lib/constants'

export default function App({
    control, value, active, activity = null,
    onActivate, onUpdateCaseValue, onAddActivity, existsCaseValue
}) {
    const [caseValue, setCaseValue] = useState(value),
        [focus, setFocus] = useState(false)
    let prevValue = value

    useEffect(() => {
        if (!active) setCaseValue(prevValue)
        // eslint-disable-next-line
    }, [active])

    const onValueChange = value => {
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
                                datalist={caseValues}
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