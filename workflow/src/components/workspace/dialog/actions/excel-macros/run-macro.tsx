import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    ExcelMacrosRunMacro,
    IDialogProps
} from '../../../../../lib/actions'
import store, { setUpdatingProperty } from '../../../../../store'


const RunMacro: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as ExcelMacrosRunMacro,
        props = act.props,
        [macroName, setMacroName] = useState(props.macroName),
        [args, setArgs] = useState(props.arguments),
        [argumentDelimiter, setArgumentDelimiter] = useState(props.argumentDelimiter)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selected = store.getState().actions.selected,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['macroName', 'arguments', 'argumentDelimiter'].includes(updating.which)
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
    }, [
        props, props.macroName, props.arguments,
        props.argumentDelimiter
    ])

    const resetLayout = () => {
        setMacroName(props.macroName)
        setArgs(props.arguments)
        setArgumentDelimiter(props.argumentDelimiter)
    }

    const onMacroNameChange = (value: string) => {
        props.macroName = value
        resetLayout()
        act.ForceRedering()
    }

    const onArgsChange = (value: string) => {
        props.arguments = value
        resetLayout()
    }

    const onArgumentDelimiterChange = (value: string) => {
        props.argumentDelimiter = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select Excel element</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Macro name:</span>
                <Form property={properties.macroName}
                    value={macroName}
                    onChange={onMacroNameChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-40">Arguments:</span>
                <Form property={properties.arguments}
                    value={args}
                    onChange={onArgsChange}
                />
            </div>
            <div className="input-group">
                <span className="input-group-text w-40">Argument delimiter:</span>
                <Form property={properties.argumentDelimiter}
                    value={argumentDelimiter}
                    onChange={onArgumentDelimiterChange}
                />
            </div>
        </>
    )
}

export default RunMacro