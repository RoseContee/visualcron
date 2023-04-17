import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus, faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import Property from './property'


interface Props {}

const PropertyGroup: FC<Props> = (): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`property-group ${active ? 'active' : ''}`}>
            <p className="property-group-title">
                <span className="group-button"
                    onClick={() => setActive(!active)}
                >
                    <FontAwesomeIcon icon={active ? faSquareMinus : faSquarePlus} />
                </span>
                Misc
            </p>
            <div className="properties">
                <Property />
            </div>
        </li>
    )
}

export default PropertyGroup