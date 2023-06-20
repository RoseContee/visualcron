import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import SidePanel from '../side-panel'
import ResizeHandler from '../resize-handler'
import PropertyGroup from './property-group'
import { useAppSelector } from '../../store'
import { getProperties } from '../../store/settings'
import { getSelectedAction } from '../../store/action'
import { PropertiesService } from '../../services'
import { IPropertyGroup } from '../../types'

import IconLeft from '../../assets/icons/side-panel/left.png'
import IconRight from '../../assets/icons/side-panel/right.png'
import IconCategorized from '../../assets/icons/categorized.png'
import IconAlphabetical from '../../assets/icons/alphabetical.png'
import IconClear from '../../assets/icons/clear.png'


interface Props {}

const Properties: FC<Props> = (): ReactElement => {
    const properties = useAppSelector(getProperties),
        selectedAction = useAppSelector(getSelectedAction),
        [open, setOpen] = useState(true),
        [sortByCategorized, setSortByCategorized] = useState(true),
        [keyword, setKeyword] = useState(''),
        [propertyGroup, setPropertyGroup] = useState<IPropertyGroup>({}),
        [width, _setWidth] = useState(245),
        widthRef = useRef(width),
        setWidth = (width: number) => {
            widthRef.current = width
            _setWidth(width)
        }

    useEffect(() => {
        setPropertyGroup(PropertiesService.propertyGroup(selectedAction, sortByCategorized, keyword))
        // eslint-disable-next-line
    }, [properties, selectedAction, sortByCategorized, keyword])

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
                                <div className={
                                        'input-group-text form-button'
                                        + (sortByCategorized ? ' active' : '')
                                    }
                                    title="Categorized"
                                    onClick={() => setSortByCategorized(true)}
                                >
                                    <img src={IconCategorized} className="icon" alt="" />
                                </div>
                                <div className={
                                        'input-group-text form-button ms-0'
                                        + (!sortByCategorized ? ' active' : '')
                                    }
                                    title="Alphabetical"
                                    onClick={() => setSortByCategorized(false)}
                                >
                                    <img src={IconAlphabetical} className="icon" alt="" />
                                </div>
                                <div className="input-group-text border-end ms-1 me-2"></div>
                                <div className="input-group-text me-1">
                                    Search:
                                </div>
                                <input type="text"
                                    className="form-control"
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
                                            title={key}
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