import React from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'

export default function App({ data }) {
    return (
        <>
            <DropActivity label={!data.activities.length} />
            {
                data.activities.map((el, index) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog data={el} />
                        </div>
                        <DropActivity />
                    </React.Fragment>
                ))
            }
        </>
    )
}