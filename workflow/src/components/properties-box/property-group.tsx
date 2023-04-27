import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus, faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import Property from './property'
import { Base, IActionProperties } from '../../lib/actions'


interface Props {
    action: Base
    name: string,
    properties: IActionProperties
}

const PropertyGroup: FC<Props> = (
    { action, name, properties }: Props
): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`property-group ${active ? 'active' : ''}`}>
            {
                name &&
                <p className="property-group-title">
                    <span className="group-button"
                        onClick={() => setActive(!active)}
                    >
                        <FontAwesomeIcon icon={active ? faSquareMinus : faSquarePlus} />
                    </span>
                    { name }
                </p>
            }
            <div className="properties">
                {
                    properties.map((property, index) => (
                        <Property key={index}
                            action={action}
                            property={property}
                        />
                    ))
                }
            </div>
        </li>
    )
}

export default PropertyGroup