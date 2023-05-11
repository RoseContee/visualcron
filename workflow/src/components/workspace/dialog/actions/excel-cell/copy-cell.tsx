import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellCopyCell,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const CopyCell: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellCopyCell,
        props = act.props,
        [sourceAddress, setSourceAddress] = useState(props.sourceAddress),
        [destAddress, setDestAddress] = useState(props.destAddress)

        useEffect(() => {
            const unsubscribe = store.subscribe(() => {
                const selected = store.getState().actions.selected,
                    updating = store.getState().actions.updatingProperty
                if (updating && updating.where === 'property'
                    && ['sourceAddress', 'destAddress'].includes(updating.which)
                    && action.index === selected
                ) {
                    resetLayout()
                    setUpdatingProperty(null)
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
        act.ForceRedering()
    }

    const onDestAddressChange = (value: string) => {
        props.destAddress = value
        resetLayout()
        act.ForceRedering()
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