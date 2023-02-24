import React, { useEffect, useState } from 'react'

import health1Icon from '../../../../assets/images/icons/health_116.png'
import health2Icon from '../../../../assets/images/icons/health_216.png'
import health3Icon from '../../../../assets/images/icons/health_316.png'
import health4Icon from '../../../../assets/images/icons/health_416.png'
import health5Icon from '../../../../assets/images/icons/health_516.png'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronServerHealthLog'] && SetData(window['VisualCronServerHealthLog'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <table className="table-bordered w-100">
            <thead>
                <tr>
                    <th>Event date</th>
                    <th></th>
                    <th>Health</th>
                    <th>Server name</th>
                    <th>Reason for change</th>
                </tr>
            </thead>
            <tbody>
                {
                    data &&
                    data.map((log, index) => (
                        <tr key={index}>
                            <td>{ log.date }</td>
                            <td>
                                <img className="d-block icon" alt="Health"
                                    src={
                                        log.health === 1 ? health1Icon
                                        : log.health === 2 ? health2Icon
                                        : log.health === 3 ? health3Icon
                                        : log.health === 4 ? health4Icon
                                        : health5Icon
                                    }
                                />
                            </td>
                            <td>
                                {
                                    log.health === 1 ? 'Very bad'
                                    : log.health === 2 ? 'Bad'
                                    : log.health === 3 ? 'Ok'
                                    : log.health === 4 ? 'Good'
                                    : 'Excellent'
                                }
                            </td>
                            <td>{ log.server }</td>
                            <td>{ log.reason }</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}