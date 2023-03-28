import React, { FC, ReactElement, useState } from 'react'
import Group from './control-group'
import { ControlboxMenu } from '../../lib/control'
import { ControlboxMenuType } from '../../lib/data-types'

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
                        menu.map((el, index) => (
                            <Group key={index}
                                title={el.title}
                                prefix={el.prefix}
                                controls={el.controls}
                            />
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
export default ControlBox