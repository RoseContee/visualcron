import React, { useState } from 'react'
import Control from '../template'
import DropActivity from '../drop-activity'
import CollapsedView from '../collapsed'
import controls from '../../../../lib/data'

export default function App({ control, collapsed }) {
    const [activities, setActivites] = useState(control.activities)

    const onAdd = (index, type) => {
        control.AddActivity(index, new controls[type]())
        setActivites(Array.from(control.activities))
    }

    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <DropActivity label={!activities.length} onAdd={type => onAdd(0, type)} />
            {
                activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Control key={index} control={el} />
                        </div>
                        <DropActivity onAdd={type => onAdd(index + 1, type)} />
                    </React.Fragment>
                ))
            }
        </>
    )
}