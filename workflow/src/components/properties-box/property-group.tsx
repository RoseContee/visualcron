import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus, faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import Property from './property'
import { Base, IPropertyType } from '../../lib/actions'


interface Props {
    root: Base
    name: string
    properties: Array<IPropertyType>
}

const PropertyGroup: FC<Props> = (
    { root, name, properties }: Props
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
                            root={root}
                            property={property}
                        />
                    ))
                }
            </div>
        </li>
    )
}

export default PropertyGroup