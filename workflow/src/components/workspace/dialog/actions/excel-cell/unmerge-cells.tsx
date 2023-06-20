import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellUnmergeCells,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const UnmergeCells: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellUnmergeCells,
        props = act.props,
        [address, setAddress] = useState(props.address),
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
        setAddress(props.address)
    }

    const onAddressChange = (value: string) => {
        props.address = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Source:</span>
                <Form property={properties.address}
                    value={address}
                    onChange={onAddressChange}
                />
            </div>
        </>
    )
}

export default UnmergeCells