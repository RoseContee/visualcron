import React, { FC, ReactElement } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

import IconServerComputer from '../assets/icons/server-computer.png'
import IconVisualCronServer from '../assets/icons/visualcron-server.png'


interface Props {
    onClick: Function
}

const Menu: FC<Props> = (
    { onClick }: Props
): ReactElement => {
    return (
        <div className="dropdown dropend">
            <span className="text-warning control dropdown-toggle" data-bs-toggle="dropdown">
                <FontAwesomeIcon icon={faPlus} className="fs-16" />
            </span>
            {/* <ul className="dropdown-menu">
                <li className="dropdown dropdown-hover dropend">
                    <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                        <img src={IconServerComputer} alt="Server Computer" className="me-3" />
                        Server Computer
                    </span>
                    <Submenu menuItems={ServerComputerMenu} onMenuClick={addWidget} />
                </li>
                <li className="dropdown dropdown-hover dropend">
                    <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                        <img src={IconVisualCronServer} alt="VisualCron Server" className="me-3" />
                        VisualCron Server
                    </span>
                    <Submenu menuItems={VisualCronServerMenu} onMenuClick={addWidget} />
                </li>
            </ul> */}
        </div>
    )
}
export default Menu