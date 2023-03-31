import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, ExcelMacrosRunMacro
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const RunMacro: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelMacrosRunMacro,
        data = ctrl.data,
        [macroName, setMacroName] = useState(data.macroName),
        [args, setArgs] = useState(data.args),
        [delimiter, setDelimiter] = useState(data.delimiter)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setMacroName(data.macroName)
        setArgs(data.args)
        setDelimiter(data.delimiter)
    }

    const onMacroNameChange = (value: string) => {
        data.macroName = value
        ctrl.ForceRedering()
        resetLayout()
    }

    const onArgsChange = (value: string) => {
        data.args = value
        resetLayout()
    }

    const onDelimiterChange = (value: string) => {
        data.delimiter = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Macro name:</span>
                <input type="text" className="form-control"
                    value={macroName}
                    onChange={e => onMacroNameChange(e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Arguments:</span>
                <input type="text" className="form-control"
                    value={args}
                    onChange={e => onArgsChange(e.target.value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Argument delimiter:</span>
                <input type="text" className="form-control"
                    value={delimiter}
                    onChange={e => onDelimiterChange(e.target.value)}
                />
            </div>
        </>
    )
}
export default RunMacro