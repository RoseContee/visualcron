import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import controls from '../../../../../lib/control-types'

export default function App({ data, onChildChange }) {
    const [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        updateState()
        // eslint-disable-next-line
    }, [data])

    const updateState = () => {
        setActivites(Array.from(data.activities))
        onChildChange(data.activities.length)
    }

    const onAdd = (index, type) => {
        const control = new controls[type]()
        let activity = control
        if (['Label', 'GoTo'].includes(type)) {
            control.setError(false)
            activity = new controls['Flow']()
            activity.AddActivity(0, control)
        }
        data.AddActivity(index, activity)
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