import React, { useEffect, useState } from 'react'

import flagIcon from '../../../../assets/images/icons/event.png'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronServerEvents'] && SetData(window['VisualCronServerEvents'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <table className="table-bordered w-100">
            <thead>
                <tr>
                    <th></th>
                    <th>Event Date</th>
                    <th>Server</th>
                    <th>Event Type</th>
                    <th>Message</th>
                </tr>
            </thead>
            <tbody>
                {
                    data &&
                    data.map((event, index) => (
                        <tr key={index}>
                            <td><img src={flagIcon} alt="Event" className="icon" /></td>
                            <td>{ event.date }</td>
                            <td>{ event.server }</td>
                            <td>{ event.type }</td>
                            <td>{ event.message }</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}