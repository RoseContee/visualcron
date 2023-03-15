import React, { useRef, useState } from 'react'
import DropActivity from '../../components/drop-activity'

export default function App({ default_value = false, value = null, activity = null, active, onActivate, onUpdateValue }) {
    const caseRef = useRef(),
        [update, setUpdate] = useState(false)

    const onKeyDown = e => {
        if (e.keyCode === 13) {
            const value = caseRef.current.value
            if (!value) {
                alert('Please choose case key')
                return caseRef.current.focus()
            }
            //alert(`A switch case with the key '' already exists. Choose a different key.`)
            onUpdateValue(value)
            setUpdate(false)
        }
    }

    return (
        <>
            <div className={
                active ? `border border-bottom-0 mb-1 ${!default_value ? 'border-top-0' : ''}`
                : ''
            }>
                <div className="d-flex align-items-center justify-content-between"
                    onClick={() => !active && onActivate()}
                >
                    {
                        default_value ?
                        <p className="m-0">Default</p>
                        :
                        <div className="d-flex align-items-center">
                            <span className="text-muted me-2">Case</span>
                            {
                                update ?
                                <input type="text" className="case-control"
                                    autoComplete="off" list="cases-value"
                                    ref={caseRef} autoFocus={true}
                                    onBlur={() => setUpdate(false)}
                                    onKeyDown={onKeyDown}
                                />
                                :
                                <p className="text-dark m-0" style={{minWidth: '158px'}}
                                    onClick={() => active && setUpdate(true)}
                                >
                                    { value }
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
                    <DropActivity hover={false} label={true} className="py-4" />
                }
            </div>
            <hr className="my-0" />
        </>
    )
}