import React from 'react'
import Submenu from './Submenu'

import FolderIcon from '../assets/images/icons/folder.png'
import FileIcon from '../assets/images/icons/file.png'

export default ({ menu, onMenuClick }) => {
    const onClick = () => {
        if (!menu.submenu) onMenuClick(menu.type)
    }

    return (
        <li className="dropdown dropdown-hover dropend">
            <span className={"dropdown-item" + (menu.submenu ? " dropdown-toggle" : '')}
                data-bs-toggle={menu.submenu ? "dropdown" : ''}
                onClick={onClick}
            >
                <img src={menu.submenu ? FolderIcon : FileIcon} alt={menu.title} className="me-3" />
                { menu.title }
            </span>
            {
                menu.submenu &&
                <Submenu menuItems={menu.submenu} onMenuClick={onMenuClick} />
            }
        </li>
    )
}