import React from 'react'

export default () => {
    return (
        <div>
            VisualCron Server / Database statistics
            Database statistics
            <table className="table-bordered w-100">
                <thead>
                    <tr>
                        <th>Query</th>
                        <th>Second</th>
                        <th>Minute</th>
                        <th>Hour</th>
                        <th>Day</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>INSERT</td>
                        <td>1</td>
                        <td>21</td>
                        <td>1371</td>
                        <td>8638</td>
                    </tr>
                    <tr>
                        <td>SELECT</td>
                        <td>0</td>
                        <td>0</td>
                        <td>23</td>
                        <td>91</td>
                    </tr>
                    <tr>
                        <td>UPDATE</td>
                        <td>0</td>
                        <td>0</td>
                        <td>0</td>
                        <td>0</td>
                    </tr>
                    <tr>
                        <td>DELETE</td>
                        <td>0</td>
                        <td>0</td>
                        <td>0</td>
                        <td>19</td>
                    </tr>
                    <tr>
                        <td>Total</td>
                        <td>1</td>
                        <td>21</td>
                        <td>1394</td>
                        <td>8729</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}