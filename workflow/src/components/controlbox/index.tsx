import React, { FC, ReactElement, useState } from 'react'
import Group from './control-group'
import { ControlMenu as treeMenu } from '../../lib/control'

import IconClear from '../../assets/images/icons/clear.png'

interface Props {}

const ControlBox: FC<Props> = (): ReactElement => {
    const [keyword, setKeyword] = useState(''),
        [menu, setMenu] = useState(treeMenu)

    const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const search = e.target.value
        setMenu(filterMenu(search))
        setKeyword(search)
    }

    const onClearFilter = () => {
        setMenu(treeMenu)
        setKeyword('')
    }

    const filterMenu = (keyword: string) => {
        if (!keyword) return treeMenu
        const filteredMenu: Array<{title: string, controls: Array<string>}> = []
        treeMenu.map((group, index) => (
            filteredMenu.push({
                title: group.title,
                controls: group.controls.filter(el => el.toLowerCase().includes(keyword.toLowerCase()))
            })
        ))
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
                        menu.map((el, index) => (
                            <Group key={index} title={el.title} controls={el.controls} />
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
export default ControlBox