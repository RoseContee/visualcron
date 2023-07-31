import React, { FC, ReactElement } from 'react'
import { Dropdown } from 'react-bootstrap'
import DropdownItem from './item'
import { IMenuItem } from '../../../lib/cards'

import IconFolder from '../../../assets/icons/folder.png'
import IconFile from '../../../assets/icons/file.png'


interface Props {
    menu: IMenuItem
    onOpen?: Function
    onMenuClick?: Function
}

const Menu: FC<Props> = (
    { menu, onOpen, onMenuClick }: Props
): ReactElement => {
    const {icon, title, items} = menu

    const onMenuOpen = (show: boolean) => {
        if (!title && onOpen) onOpen(show)
    }

    return (
        <Dropdown className="dropdown" drop="end"
            onToggle={onMenuOpen}
        >
            <Dropdown.Toggle as={DropdownItem}
                icon={icon || IconFolder} title={title}
                className={title ? 'dropdown-item' : 'main-toggle'}
            />
            <Dropdown.Menu>
                {
                    items?.map((item, index) => (
                        <React.Fragment key={index}>
                            {
                                item.items ?
                                <Dropdown.Item as={Menu}
                                    menu={item}
                                    onMenuClick={onMenuClick}
                                />
                                :
                                <Dropdown.Item as={DropdownItem}
                                    icon={IconFile} title={item.title}
                                    onClick={() => onMenuClick && onMenuClick(item.type)}
                                />
                            }
                        </React.Fragment>
                    ))
                }
            </Dropdown.Menu>
        </Dropdown>
    )
}

export default Menu