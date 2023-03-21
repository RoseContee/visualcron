import React, { useLayoutEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'

export default function App({ data }) {
    const [activities, setActivites] = useState([])

    useLayoutEffect(() => {
        setActivites(data.activities)
        // eslint-disable-next-line
    }, [data.activities])

    const onAdd = (index, control) => {
        data.AddActivity(index, control)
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