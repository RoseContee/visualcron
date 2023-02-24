import React from 'react'
import MenuItem from './MenItem'

export default ({ menuItems, onMenuClick }) => {
    return (
        <ul className="dropdown-menu">
            {
                menuItems.map((menu, index) => (
                    <MenuItem key={index} menu={menu} onMenuClick={onMenuClick} />
                ))
            }
        </ul>
    )
}