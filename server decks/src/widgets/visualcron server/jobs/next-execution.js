import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Jobs / Next execution
            Next execution
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Job name</th>
                        <th>Job next execution</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Backup settings</td>
                        <td>Server off</td>
                    </tr>
                    <tr>
                        <td>Delete old log files</td>
                        <td>Server off</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}