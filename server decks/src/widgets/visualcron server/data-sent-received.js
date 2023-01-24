import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Data sent/received
            Data sent/received
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th></th>
                        <th>Total</th>
                        <th>Month</th>
                        <th>Day</th>
                        <th>Hour</th>
                        <th>Minute</th>
                        <th>Second</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Sent</td>
                        <td>15.00 MB</td>
                        <td>1.00 MB</td>
                        <td>2.00 MB</td>
                        <td>3.00 MB</td>
                        <td>4.00 MB</td>
                        <td>5.00 MB</td>
                    </tr>
                    <tr>
                        <td>Received</td>
                        <td>15.00 MB</td>
                        <td>1.00 MB</td>
                        <td>2.00 MB</td>
                        <td>3.00 MB</td>
                        <td>4.00 MB</td>
                        <td>5.00 MB</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}