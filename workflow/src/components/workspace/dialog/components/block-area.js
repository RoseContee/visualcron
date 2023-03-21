import React, { useState } from 'react'
import Dialog from '../index'
import DropActivity from './drop-activity'

export default function App({ className, placeholder, activity, onAdd }) {
    const [hovered, setHovered] = useState(false)

    return (
        <div className={`activity-frame ${className || ''} ${hovered ? 'active' : ''}`}>
            {
                activity ?
                <div className="d-flex justify-content-center">
                    <div>
                        <DropActivity className="py-1" bar={true}
                            onAdd={control => onAdd && onAdd(0, control)}
                            onHover={setHovered}
                        />
                        <Dialog control={activity} />
                        <DropActivity className="py-1" bar={true}
                            onAdd={control => onAdd && onAdd(1, control)}
                            onHover={setHovered}
                        />
                    </div>
                </div>
                :
                <DropActivity className="d-flex align-items-center h-100 py-2"
                    hover={false} label={true} placeholder={placeholder}
                    onAdd={control => onAdd && onAdd(0, control)}
                    onHover={setHovered}
                />
            }
        </div>
    )
}