import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import SidePanel from '../side-panel'
import PropertyGroup from './property-group'
import ResizeHandler from '../resize-handler'
import {
    Base, IPropertyType, IActionType
} from '../../lib/actions'
import store from '../../store'

import IconLeft from '../../assets/icons/side-panel/left.png'
import IconRight from '../../assets/icons/side-panel/right.png'
import IconCategorized from '../../assets/icons/categorized.png'
import IconAlphabetical from '../../assets/icons/alphabetical.png'
import IconClear from '../../assets/icons/clear.png'


interface IActionPropertyGroup {
    [name: string]: Array<IPropertyType>
}
interface Props {
    root: Base
}

const Properties: FC<Props> = (
    { root }: Props
): ReactElement => {
    const [open, setOpen] = useState(true),
        [sortByCategorized, setSortByCategorized] = useState(true),
        [keyword, setKeyword] = useState(''),
        [properties, setProperties] = useState(store.getState().actions.properties),
        [selectedAction, setSelectedAction] = useState(store.getState().actions.selectedAction),
        [propertyGroup, setPropertyGroup] = useState<IActionPropertyGroup>({}),
        [width, _setWidth] = useState(245),
        widthRef = useRef(width),
        setWidth = (width: number) => {
            widthRef.current = width
            _setWidth(width)
        }

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setProperties(store.getState().actions.properties)
            setSelectedAction(store.getState().actions.selectedAction)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const action = root.Search(selectedAction) as Base
        if (properties && action) {
            const type = action.constructor.name as IActionType,
                propertyGroup = {} as IActionPropertyGroup
            if (properties[type]) {
                const box = Array.from(properties[type])
                box.sort((a, b) => {
                    let result
                    if (sortByCategorized) {
                        result = a.groupName.localeCompare(b.groupName)
                        if (!result) result = a.name.localeCompare(b.name)
                    } else {
                        result = a.name.localeCompare(b.name)
                    }
                    return result
                })
                box.forEach(property => {
                    if (property.title.toLowerCase().includes(keyword.toLowerCase())) {
                        const key = sortByCategorized ? property.groupName : ''
                        if (!propertyGroup[key]) propertyGroup[key] = []
                        propertyGroup[key].push(property)
                    }
                })
            }
            setPropertyGroup(propertyGroup)
        }
        // eslint-disable-next-line
    }, [sortByCategorized, keyword, properties, selectedAction])

    const onResize = (step: number) => {
        let width = widthRef.current + step
        if (width < 150) width = 150
        setWidth(width)
    }

    return (
        <>
            {
                open &&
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
                                <input type="text" className="form-control" placeholder=""
                                    value={keyword}
                                    onChange={e => setKeyword(e.target.value)}
                                />
                                <div className="input-group-text form-button px-1 ms-0"
                                    onClick={() => setKeyword('')}
                                >
                                    <img src={IconClear} className="icon" alt="Clear filter" />
                                </div>
                            </div>
                            <hr className="my-1" />
                            <ul>
                                {
                                    Object.keys(propertyGroup).map((key, index) => (
                                        <PropertyGroup key={index}
                                            root={root}
                                            name={key}
                                            properties={propertyGroup[key]}
                                        />
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
                </div>
            }
            <SidePanel className="right-panel"
                icon={open ? IconRight : IconLeft}
                title="Properties"
                onClick={() => setOpen(!open)}
            />
        </>
    )
}

export default Properties