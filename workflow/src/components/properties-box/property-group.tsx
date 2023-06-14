import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus, faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import Property from './property'
import { IPropertyType } from '../../types'


interface Props {
    title: string
    properties: Array<IPropertyType>
}

const PropertyGroup: FC<Props> = (
    { title, properties }: Props
): ReactElement => {
    const [active, setActive] = useState(true)

    return (
        <li className={`property-group ${active ? 'active' : ''}`}>
            {
                title &&
                <p className="property-group-title">
                    <span className="group-button"
                        onClick={() => setActive(!active)}
                    >
                        <FontAwesomeIcon icon={active ? faSquareMinus : faSquarePlus} />
                    </span>
                    { title }
                </p>
            }
            <div className="properties">
                {
                    properties.map((property, index) => (
                        <Property key={index}
                            property={property}
                        />
                    ))
                }
            </div>
        </li>
    )
}

export default PropertyGroup