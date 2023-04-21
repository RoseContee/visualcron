import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelCellMergeCells,
    IViewProps
} from '../../../../../lib/actions'


const MergeCells: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelCellMergeCells,
        data = act.data,
        [sourceAddress, setSourceAddress] = useState(data.sourceAddress),
        [destAddress, setDestAddress] = useState(data.destAddress)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSourceAddress(data.sourceAddress)
        setDestAddress(data.destAddress)
    }

    const onSourceAddressChange = (value: string) => {
        data.sourceAddress = value
        act.ForceRedering()
        resetLayout()
    }

    const onDestAddressChange = (value: string) => {
        data.destAddress = value
        act.ForceRedering()
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-25">Source:</span>
                <input type="text" className="form-control"
                    value={sourceAddress}
                    onChange={e => onSourceAddressChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-25">Destination:</span>
                <input type="text" className="form-control"
                    value={destAddress}
                    onChange={e => onDestAddressChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default MergeCells