import React, { useEffect, useState } from 'react'

import health1Icon from '../../../../assets/images/icons/health1.png'
import health2Icon from '../../../../assets/images/icons/health2.png'
import health3Icon from '../../../../assets/images/icons/health3.png'
import health4Icon from '../../../../assets/images/icons/health4.png'
import health5Icon from '../../../../assets/images/icons/health5.png'

export default () => {
    const [data, SetData] = useState()

    useEffect(() => {
        const updateData = () => {
            window['VisualCronServerHealth'] && SetData(window['VisualCronServerHealth'])
            setTimeout(updateData, 100)
        }

        updateData()
    }, [])

    if (!data) return <p></p>
    return (
        <div className="p-2">
            <h5 className="fw-normal d-flex align-items-center mb-0">
                <img alt="Health" style={{width: 60, height: 40}}
                    src={
                        data === 1 ? health1Icon
                        : data === 2 ? health2Icon
                        : data === 3 ? health3Icon
                        : data === 4 ? health4Icon
                        : health5Icon
                    }
                />
                <span className="ms-2"
                    style={{
                        color: data === 1 ? '#ef4b4d'
                                : data === 2 ? '#f89b24'
                                : data === 3 ? '#f8ef2d'
                                : '#38b879'
                    }}
                >
                    {
                        data === 1 ? 'Very bad'
                        : data === 2 ? 'Bad'
                        : data === 3 ? 'Ok'
                        : data === 4 ? 'Good'
                        : 'Excellent'
                    }
                </span>
            </h5>
        </div>
    )
}