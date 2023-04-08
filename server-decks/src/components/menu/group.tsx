import React, { FC, ReactElement } from 'react'


interface Props {
    icon: string,
    title: string,
    menuItems: Array<string>,
    onClick: Function
}

const MenuGroup: FC<Props> = (): ReactElement => {
    return (
        <li className="dropdown dropdown-hover dropend">
            <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                <img src={IconServerComputer} alt="Server Computer" className="me-3" />
                Server Computer
            </span>
            <Submenu menuItems={ServerComputerMenu} onMenuClick={addWidget} />
        </li>
    )
}
export default MenuGroup