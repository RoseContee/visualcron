import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import controls from '../../../../../lib/control-types'

export default function App({ data, onResize }) {
    const [activities, setActivites] = useState([])

    useEffect(() => {
        setActivites(data.activities)
    }, [data])

    const onAdd = (index, type) => {
        data.AddActivity(index, new controls[type]())
        setActivites(Array.from(data.activities))
    }

    return (
        <>
            <DropActivity label={!activities.length} onAdd={type => onAdd(0, type)} />
            {
                activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog data={el} onResize={onResize} />
                        </div>
                        <DropActivity onAdd={type => onAdd(index + 1, type)} />
                    </React.Fragment>
                ))
            }
        </>
    )
}