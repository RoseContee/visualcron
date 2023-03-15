import React, { useEffect, useRef, useState } from 'react'
import BlockArea from '../../components/block-area'

export default function App({
    value, active, activity = null,
    onActivate, onUpdateValue, onAddActivity, existsCaseValue
}) {
    const caseRef = useRef(),
        [caseValue, setCaseValue] = useState(value),
        [update, setUpdate] = useState(false)
    let prevValue = value

    useEffect(() => {
        if (!active) {
            setCaseValue(prevValue)
            setUpdate(false)
        }
        // eslint-disable-next-line
    }, [active])

    const onKeyDown = e => {
        if (e.keyCode === 13) caseRef.current.blur()
    }

    const onBlur = e => {
        const value = e.target.value
        if (!value) return alert('Please choose case key')
        if (existsCaseValue(value)) return
        prevValue = value
        setCaseValue(value)
        onUpdateValue(value)
        setUpdate(false)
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
                                update && active ?
                                <input type="text" className="case-control"
                                    autoComplete="off" list="cases-value" autoFocus={true}
                                    ref={caseRef} value={caseValue}
                                    onChange={({ target: { value } }) => setCaseValue(value)}
                                    onKeyDown={onKeyDown} onBlur={onBlur}
                                />
                                :
                                <p className="text-dark m-0" style={{minWidth: '158px'}}
                                    onClick={() => active && setUpdate(true)}
                                >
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