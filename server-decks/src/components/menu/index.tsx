import React, { FC, ReactElement } from 'react'
import { Dropdown } from 'react-bootstrap'
import DropdownItem from './item'
import { IMenuItem } from '../../lib/decks'

import IconFolder from '../../assets/icons/folder.png'
import IconFile from '../../assets/icons/file.png'


interface Props {
    menu: IMenuItem,
    onMenuClick?: Function
}

const Menu: FC<Props> = (
    { menu, onMenuClick }: Props
): ReactElement => {
    const {icon, title, items} = menu

    return (
        <Dropdown className="dropdown" drop="end">
            <Dropdown.Toggle as={DropdownItem}
                icon={icon || IconFolder} title={title}
                className={title ? 'dropdown-item' : 'text-warning control m-0'}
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