import React from 'react'
import Control from '../template'
import DropActivity from '../drop-activity'
import CollapsedView from '../collapsed'

export default function App({ control, collapsed }) {
    if (collapsed) {
        return <CollapsedView />
    }
    return (
        <>
            <DropActivity label={!control.activities.length} />
            {
                control.activities.map((control, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Control key={index} control={control} />
                        </div>
                        <DropActivity />
                    </React.Fragment>
                ))
            }
        </>
    )
}