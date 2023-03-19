import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'

export default function App({ data, onChildChange }) {
    const [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        updateState()
        // eslint-disable-next-line
    }, [data])

    const updateState = () => {
        setActivites(Array.from(data.activities))
        if (onChildChange) onChildChange(data.activities.length)
    }

    const onAdd = (index, control) => {
        data.AddActivity(index, control)
        updateState()
    }

    return (
        <>
            <DropActivity label={!activities.length} onAdd={type => onAdd(0, type)} />
            {
                activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog control={el} />
                        </div>
                        <DropActivity onAdd={type => onAdd(index + 1, type)} />
                    </React.Fragment>
                ))
            }
        </>
    )
}