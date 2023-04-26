import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import PropertyGroup from './property-group'
import ResizeHandler from '../resize-handler'
import { Base } from '../../lib/actions'
import store from '../../store'

import IconCategorized from '../../assets/icons/categorized.png'
import IconAlphabetical from '../../assets/icons/alphabetical.png'
import IconClear from '../../assets/icons/clear.png'


interface Props {
    action: Base
}

const Properties: FC<Props> = (
    { action }: Props
): ReactElement => {
    const [propertyBox, setPropertyBox] = useState(store.getState().actions.propertyBox),
        [selected, setSelected] = useState(store.getState().actions.selected),
        [width, _setWidth] = useState(245),
        [sortByCategorized, setSortByCategorized] = useState(true),
        widthRef = useRef(width),
        setWidth = (width: number) => {
            widthRef.current = width
            _setWidth(width)
        }

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setPropertyBox(store.getState().actions.propertyBox)
            setSelected(store.getState().actions.selected)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        const control = action.Search(selected)
        if (propertyBox && control) {
        }
    }, [propertyBox, selected, sortByCategorized])

    const onResize = (step: number) => {
        let width = widthRef.current + step
        if (width < 150) width = 150
        setWidth(width)
    }

    return (
        <div className="properties-box">
            <ResizeHandler direction="rtl"
                onResize={onResize}
            />
            <div style={{width: width}}>
                <div className="properties-area">
                    <p className="mb-1">Sequence</p>
                    <div className="input-group">
                        <div className={`input-group-text form-button ${sortByCategorized ? 'active' : ''}`}
                            title="Categorized"
                            onClick={() => setSortByCategorized(true)}
                        >
                            <img src={IconCategorized} className="icon" alt="" />
                        </div>
                        <div className={`input-group-text form-button ms-0 ${!sortByCategorized ? 'active' : ''}`}
                            title="Alphabetical"
                            onClick={() => setSortByCategorized(false)}
                        >
                            <img src={IconAlphabetical} className="icon" alt="" />
                        </div>
                        <div className="input-group-text border-end ms-1 me-2"></div>
                        <div className="input-group-text me-1">
                            Search:
                        </div>
                        <input type="text" className="form-control" placeholder="" />
                        <div className="input-group-text form-button px-1 ms-0">
                            <img src={IconClear} className="icon" alt="Clear filter" />
                        </div>
                    </div>
                    <hr className="my-1" />
                    <ul>
                        <PropertyGroup />
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Properties