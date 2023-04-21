import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    ExcelMacrosRunMacro,
    IViewProps
} from '../../../../../lib/actions'


const RunMacro: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelMacrosRunMacro,
        data = act.data,
        [macroName, setMacroName] = useState(data.macroName),
        [args, setArgs] = useState(data.arguments),
        [argumentDelimiter, setArgumentDelimiter] = useState(data.argumentDelimiter)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setMacroName(data.macroName)
        setArgs(data.arguments)
        setArgumentDelimiter(data.argumentDelimiter)
    }

    const onMacroNameChange = (value: string) => {
        data.macroName = value
        act.ForceRedering()
        resetLayout()
    }

    const onArgsChange = (value: string) => {
        data.arguments = value
        resetLayout()
    }

    const onArgumentDelimiterChange = (value: string) => {
        data.argumentDelimiter = value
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
                    value={argumentDelimiter}
                    onChange={e => onArgumentDelimiterChange(e.target.value)}
                />
            </div>
        </>
    )
}

export default RunMacro