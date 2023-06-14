import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    ExcelMacrosRunMacro, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const RunMacro: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelMacrosRunMacro,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [macroName, setMacroName] = useState(props.macroName),
        [args, setArgs] = useState(props.arguments),
        [argumentDelimiter, setArgumentDelimiter] = useState(props.argumentDelimiter)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setMacroName(props.macroName)
        setArgs(props.arguments)
        setArgumentDelimiter(props.argumentDelimiter)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Macro name:</span>
                <Form property={PropertiesService.property(actionType, 'macroName')}
                    value={macroName}
                    onChange={(value: string) => onValueChange('macroName', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Arguments:</span>
                <Form property={PropertiesService.property(actionType, 'arguments')}
                    value={args}
                    onChange={(value: string) => onValueChange('arguments', value)}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Argument delimiter:</span>
                <Form property={PropertiesService.property(actionType, 'argumentDelimiter')}
                    value={argumentDelimiter}
                    onChange={(value: string) => onValueChange('argumentDelimiter', value)}
                />
            </div>
        </>
    )
}

export default RunMacro