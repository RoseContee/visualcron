import React, { useEffect, useState } from 'react'
import ComboBox from '../../components/combo-box'
import BlockArea from '../../components/block-area'
import { cases as caseValues } from '../../../../../lib/constants'

export default function App({
    value, active, activity = null,
    onActivate, onUpdateValue, onAddActivity, existsCaseValue
}) {
    const [caseValue, setCaseValue] = useState(value)
    let prevValue = value

    useEffect(() => {
        if (!active) {
            setCaseValue(prevValue)
        }
        // eslint-disable-next-line
    }, [active])

    const onValueChange = value => {
        if (!value) return alert('Please choose case key')
        if (existsCaseValue(value)) return
        prevValue = value
        setCaseValue(value)
        onUpdateValue(value)
    }

    return (
        <>
            <div className={
                active ? `border border-bottom-0 mb-1 ${value ? 'border-top-0' : ''}`
                : ''
            }>
                <div className="d-flex align-items-center justify-content-between"
                    onClick={() => !active && onActivate()}
                >
                    {
                        !value ?
                        <p className="m-0">Default</p>
                        :
                        <div className="d-flex align-items-center">
                            <span className="text-muted me-2">Case</span>
                            {
                                active ?
                                <ComboBox className="mt-1"
                                    autoFocus={true} datalist={caseValues}
                                    value={caseValue} onChange={onValueChange}
                                />
                                :
                                <p className="m-0">
                                    { caseValue }
                                </p>
                            }
                        </div>
                    }
                    {
                        !active &&
                        <span className="text-holder" title="Add an activity">
                            Add an activity
                        </span>
                    }
                </div>
                {
                    active &&
                    <BlockArea className="py-5"
                        activity={activity} onAdd={onAddActivity}
                    />
                }
            </div>
            <hr className="my-0" />
        </>
    )
}