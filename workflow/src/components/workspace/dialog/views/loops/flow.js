import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'

export default function App({ control }) {
    const data = control.data,
        [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activities])

    const resetLayout = () => {
        setActivites(data.activities)
    }

    const onAddActivity = (index, activity) => {
        control.AddActivity(index, activity)
    }

    return (
        <>
            <DropActivity control={control}
                hover={true}
                label={!activities.length}
                onAdd={activity => onAddActivity(0, activity)}
            />
            {
                activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog control={el} />
                        </div>
                        <DropActivity control={control}
                            hover={true}
                            onAdd={activity => onAddActivity(index + 1, activity)}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}