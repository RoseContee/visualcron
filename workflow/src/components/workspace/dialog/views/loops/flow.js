import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'

export default function App({ data }) {
    const [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activities])

    const resetLayout = () => {
        setActivites(data.activities)
    }

    const onAdd = (index, control) => {
        data.AddActivity(index, control)
    }

    return (
        <>
            <DropActivity label={!activities.length} onAdd={control => onAdd(0, control)} />
            {
                activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog control={el} />
                        </div>
                        <DropActivity onAdd={control => onAdd(index + 1, control)} />
                    </React.Fragment>
                ))
            }
        </>
    )
}