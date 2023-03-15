import React from 'react'
import DropActivity from '../../components/drop-activity'

export default function App({ which, name, activity, active, onActivate, onUpdateName }) {
    return (
        <>
            <div className={
                active ? `border border-bottom-0 mb-1 ${!['Try', 'Finally'].includes(which) ? 'border-top-0' : ''}`
                : ''
            }>
                <div className="d-flex align-items-center justify-content-between"
                    onClick={() => !active && onActivate()}
                >
                    <span className={['Try', 'Finally'].includes(which) ? 'text-dark fw-bold' : ''}
                        title={!['Try', 'Finally'].includes(which) ? which : ''}
                    >
                        { which.split('.').pop() }
                    </span>
                    {
                        active ?
                        !['Try', 'Finally'].includes(which) &&
                        <input type="text" className="exception-control mt-1"
                            value={name} onChange={({ target: { value } }) => onUpdateName(value)}
                        />
                        :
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
            {
                which !== 'Finally' &&
                <hr className="my-0" />
            }
        </>
    )
}