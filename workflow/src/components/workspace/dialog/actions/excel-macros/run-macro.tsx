import React, { FC, ReactElement, useEffect, useState } from 'react'
import { String } from '../../../../form'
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
                <String value={macroName}
                    onChange={onMacroNameChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Arguments:</span>
                <String value={args}
                    onChange={onArgsChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Argument delimiter:</span>
                <String value={argumentDelimiter}
                    onChange={onArgumentDelimiterChange}
                />
            </div>
        </>
    )
}

export default RunMacro