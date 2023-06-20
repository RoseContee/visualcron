import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { useAppSelector } from '../../store'
import { getRendering } from '../../store/settings'
import { getSelectedAction } from '../../store/action'
import { ActionService } from '../../services'
import { IPropertyType } from '../../types'


interface Props {
    property: IPropertyType
}

const Property: FC<Props> = (
    { property }: Props
): ReactElement => {
    const selectedAction = useAppSelector(getSelectedAction),
        action = ActionService.findAction(selectedAction),
        rendering = useAppSelector(getRendering),
        [value, setValue] = useState(action?.GetProp(property.name))

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [property, rendering, selectedAction])

    const resetLayout = () => {
        if (action) setValue(action.GetProp(property.name))
    }

    const onChange = (value: any) => {
        if (action) action.SetProp(property.name, value)
    }

    return (
        <div className="row">
            <div className="col-6">
                { property.title }
            </div>
            <div className="col-6">
                <Form property={property}
                    value={value}
                    onChange={onChange}
                />
            </div>
        </div>
    )
}

export default Property