import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../form'
import { Base, IPropertyType } from '../../lib/actions'
import store from '../../store'


interface Props {
    root: Base
    property: IPropertyType
}

const Property: FC<Props> = (
    { root, property }: Props
): ReactElement => {
    const action = root.Search(store.getState().actions.selectedAction) as Base,
        [value, setValue] = useState<any>(action?.props[property.name]),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        const action = root.Search(store.getState().actions.selectedAction) as Base
        if (action) {
            setValue(action.props[property.name])
        }
    }

    const onChange = (value: any) => {
        const action = root.Search(store.getState().actions.selectedAction) as Base
        if (action) {
            action.props[property.name] = value
            action.ForceRendering()
        }
    }

    console.log(property.name, value)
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