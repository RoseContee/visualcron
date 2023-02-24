import React, { useEffect, useState } from 'react'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronNextExecution'] && SetData(window['VisualCronNextExecution'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    return (
        <table className="table-bordered w-100">
            <thead>
                <tr>
                    <th>Next execution</th>
                    <th>Job name</th>
                </tr>
            </thead>
            <tbody>
                {
                    data &&
                    data.map((execution, index) => (
                        <tr key={index}>
                            <td>{ execution.nextExecution }</td>
                            <td>{ execution.name }</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}