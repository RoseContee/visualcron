import React, { FC, ReactElement, useRef, useState } from 'react'
import SidePanel from '../side-panel'
import Group from './action-group'
import ResizeHandler from '../resize-handler'
import {
    ActionsboxMenu, IActionsBoxMenu,
    IActionMenu, IActionType
} from '../../lib/actions'

import IconLeft from '../../assets/icons/side-panel/left.png'
import IconRight from '../../assets/icons/side-panel/right.png'
import IconClear from '../../assets/icons/clear.png'


interface Props {}

const ActionsBox: FC<Props> = (): ReactElement => {
    const [open, setOpen] = useState(true),
        [keyword, setKeyword] = useState(''),
        [menu, setMenu] = useState(ActionsboxMenu),
        [width, _setWidth] = useState(245),
        widthRef = useRef(width),
        setWidth = (width: number) => {
            widthRef.current = width
            _setWidth(width)
        }

    const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const search = e.target.value
        setMenu(filterMenu(search))
        setKeyword(search)
    }

    const onClearFilter = () => {
        setMenu(ActionsboxMenu)
        setKeyword('')
    }

    const filterMenu = (keyword: string) => {
        if (!keyword) return ActionsboxMenu
        const filteredMenu: IActionsBoxMenu = []
        ActionsboxMenu.map((group, index) => {
            const actions: IActionMenu = {}
            let type: IActionType
            for (type in group.actions) {
                const action = group.actions[type as keyof typeof group.actions]
                if (action?.title.toLowerCase().includes(keyword.toLowerCase())) {
                    actions[type] = action
                }
            }
            return filteredMenu.push({
                title: group.title,
                actions: actions
            })
        })
        return filteredMenu
    }

    const onResize = (step: number) => {
        let width = widthRef.current + step
        if (width < 150) width = 150
        setWidth(width)
    }

    return (
        <>
            <SidePanel className="left-panel"
                icon={open ? IconLeft : IconRight}
                title="Actions"
                onClick={() => setOpen(!open)}
            />
            {
                open &&
                <div className="actions-box">
                    <div className="actions-box-area" style={{width: width}}>
                        <div className="input-group">
                            <input type="text" className="form-control" placeholder="Search..."
                                value={keyword}
                                onChange={onSearch}
                            />
                            <div className="input-group-text form-button px-1 ms-1"
                                onClick={onClearFilter}
                            >
                                <img src={IconClear} className="icon" alt="Clear filter" />
                            </div>
                        </div>
                        <ul>
                            {
                                menu.map((group, index) => (
                                    <Group key={index}
                                        group={group}
                                    />
                                ))
                            }
                        </ul>
                    </div>
                    <ResizeHandler direction="ltr"
                        onResize={onResize}
                    />
                </div>
            }
        </>
    )
}

export default ActionsBox