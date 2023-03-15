import React from 'react'
import Dialog from '../index'
import DropActivity from './drop-activity'

export default function App({ className, placeholder, activity, onAdd }) {
    return (
        <>
            {
                activity ?
                <div className="d-flex align-items-center justify-content-center">
                    <div>
                        <DropActivity className="py-1" bar={true}
                            onAdd={type => onAdd(0, type)}
                        />
                        <Dialog control={activity} />
                        <DropActivity className="py-1" bar={true}
                            onAdd={type => onAdd(1, type)}
                        />
                    </div>
                </div>
                :
                <DropActivity className={`d-flex align-items-center h-100 py-3 ${className || ''}`}
                    hover={false} label={true} placeholder={placeholder}
                    onAdd={type => onAdd(0, type)}
                />
            }
        </>
    )
}