import React, { useState } from 'react'
import Group from './group'
import { controlbox } from '../../lib/menu'

import IconClear from '../../assets/images/icons/clear.png'

export default function App() {
    const [keyword, setKeyword] = useState(''),
        [menu, setMenu] = useState(controlbox)

    const onSearch = e => {
        const search = e.target.value
        setMenu(filterMenu(search))
        setKeyword(search)
    }

    const onClearFilter = () => {
        setMenu(controlbox)
        setKeyword('')
    }

    const filterMenu = keyword => {
        if (!keyword) return controlbox
        const filteredMenu = []
        controlbox.map((group, index) => (
            filteredMenu.push({
                title: group.title,
                controls: group.controls.filter(el => el.toLowerCase().includes(keyword.toLowerCase()))
            })
        ))
        return filteredMenu
    }

    return (
        <div className="controlbox">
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
    )
}