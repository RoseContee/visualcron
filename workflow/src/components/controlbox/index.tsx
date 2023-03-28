import React, { FC, ReactElement, useState } from 'react'
import Group from './control-group'
import {
    ControlboxMenu, ControlboxMenuType,
    ControlMenuType, ControlType
} from '../../lib/control'

import IconClear from '../../assets/icons/clear.png'

interface Props {}

const ControlBox: FC<Props> = (): ReactElement => {
    const [keyword, setKeyword] = useState(''),
        [menu, setMenu] = useState(ControlboxMenu)

    const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const search = e.target.value
        setMenu(filterMenu(search))
        setKeyword(search)
    }

    const onClearFilter = () => {
        setMenu(ControlboxMenu)
        setKeyword('')
    }

    const filterMenu = (keyword: string) => {
        if (!keyword) return ControlboxMenu
        const filteredMenu: ControlboxMenuType = []
        ControlboxMenu.map((group, index) => {
            const controls: ControlMenuType = {}
            let type: ControlType
            for (type in group.controls) {
                const control = group.controls[type as keyof typeof group.controls]
                if (control?.title.toLowerCase().includes(keyword.toLowerCase())) {
                    controls[type] = control
                }
            }
            return filteredMenu.push({
                title: group.title,
                controls: controls
            })
        })
        return filteredMenu
    }

    return (
        <div className="controlbox">
            <div className="controlbox-area">
                <div className="input-group">
                    <input type="text" className="form-control" placeholder="Search..."
                        value={keyword} onChange={onSearch}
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
        </div>
    )
}
export default ControlBox