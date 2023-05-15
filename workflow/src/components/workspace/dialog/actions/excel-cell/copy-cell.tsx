import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellCopyCell,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const CopyCell: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellCopyCell,
        props = act.props,
        [sourceAddress, setSourceAddress] = useState(props.sourceAddress),
        [destAddress, setDestAddress] = useState(props.destAddress)

        useEffect(() => {
            const unsubscribe = store.subscribe(() => {
                const selectedAction = store.getState().actions.selectedAction,
                    updating = store.getState().actions.updatingProperty
                if (updating && updating.where === 'property'
                    && ['sourceAddress', 'destAddress'].includes(updating.which)
                    && action.index === selectedAction
                ) {
                    resetLayout()
                    updatingProperty(null)
                }
            })
            return () => {
                unsubscribe()
            }
            // eslint-disable-next-line
        }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.sourceAddress, props.destAddress])

    const resetLayout = () => {
        setSourceAddress(props.sourceAddress)
        setDestAddress(props.destAddress)
    }

    const onSourceAddressChange = (value: string) => {
        props.sourceAddress = value
        resetLayout()
    }

    const onDestAddressChange = (value: string) => {
        props.destAddress = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <Form property={properties.sourceAddress}
                    value={sourceAddress}
                    onChange={onSourceAddressChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <Form property={properties.destAddress}
                    value={destAddress}
                    onChange={onDestAddressChange}
                />
            </div>
        </>
    )
}

export default CopyCell