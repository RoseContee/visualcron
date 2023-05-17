import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelCellMergeCells,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const MergeCells: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelCellMergeCells,
        props = act.props,
        [sourceAddress, setSourceAddress] = useState(props.sourceAddress),
        [destAddress, setDestAddress] = useState(props.destAddress),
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
        setSourceAddress(props.sourceAddress)
        setDestAddress(props.destAddress)
    }

    const onSourceAddressChange = (value: string) => {
        props.sourceAddress = value
        act.ForceRendering()
    }

    const onDestAddressChange = (value: string) => {
        props.destAddress = value
        act.ForceRendering()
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

export default MergeCells