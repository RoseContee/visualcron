import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import PropertyGroup from './property-group'
import ResizeHandler from '../resize-handler'
import {
    Base, IActionProperty, IActionProperties, IActionPropertyGroup
} from '../../lib/actions'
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
        [width, _setWidth] = useState(245),
        [sortByCategorized, setSortByCategorized] = useState(true),
        [control, setControl] = useState(action),
        [propertyGroup, setPropertyGroup] = useState<IActionPropertyGroup>({}),
        widthRef = useRef(width),
        setWidth = (width: number) => {
            widthRef.current = width
            _setWidth(width)
        }

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setPropertyBox(store.getState().actions.propertyBox)
            const control = action.Search(store.getState().actions.selected)
            setControl(control as Base)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        if (propertyBox && control) {
            const type = control.constructor.name,
                box: IActionProperties = Array.from(propertyBox[type]),
                propertyGroup = {} as IActionPropertyGroup
            box.sort((a: IActionProperty, b: IActionProperty) => {
                let result: number
                if (sortByCategorized) {
                    result = a.groupName.localeCompare(b.groupName)
                    if (!result) result = a.name.localeCompare(b.name)
                } else {
                    result = a.name.localeCompare(b.name)
                }
                return result
            })
            box.forEach((property: IActionProperty) => {
                const key = sortByCategorized ? property.groupName : ''
                if (!propertyGroup[key]) propertyGroup[key] = []
                propertyGroup[key].push(property)
            })
            setPropertyGroup(propertyGroup)
        }
    }, [propertyBox, control, sortByCategorized])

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
                        {
                            Object.keys(propertyGroup).map((key, index) => (
                                <PropertyGroup key={index}
                                    action={control}
                                    name={key}
                                    properties={Array.from(propertyGroup[key])}
                                />
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Properties