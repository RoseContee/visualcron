import React, { FC, ReactElement, useEffect, useState } from 'react'
import store from '../../../../../store'
import {
    IViewProps, VisualcronServerHealth
} from '../../../../../lib/cards'

import Iconhealth1 from '../../../../../assets/icons/health1.png'
import Iconhealth2 from '../../../../../assets/icons/health2.png'
import Iconhealth3 from '../../../../../assets/icons/health3.png'
import Iconhealth4 from '../../../../../assets/icons/health4.png'
import Iconhealth5 from '../../../../../assets/icons/health5.png'


const ServerHealth: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronServerHealth,
        [data, setData] = useState(_card.data)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronServerHealth
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
    }
    
    return (
        <div className="p-2">
            <div className="main-area">
                <h5 className="fw-normal d-flex align-items-center m-0">
                    <img alt="Health" style={{width: 60, height: 40}}
                        src={
                            data === 1 ? Iconhealth1
                            : data === 2 ? Iconhealth2
                            : data === 3 ? Iconhealth3
                            : data === 4 ? Iconhealth4
                            : Iconhealth5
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
        </div>
    )
}
export default ServerHealth