import { createSlice } from '@reduxjs/toolkit'
import { IActionProperties } from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    index: number,
    rendering: number,
    selecting: boolean,
    selected: number,
    contextMenu: number,
    copying: number,
    properties: IActionProperties | null | any
}

const initialState: IState = {
        index: 0,
        rendering: 0,
        selecting: false,
        selected: 0,
        contextMenu: 0,
        copying: 0,
        properties: {
            "OtherSequence": [{
                "name": "isActivityDisabled",
                "groupName": "Activity",
                "title": "Is activity disabled",
                "type": "checkbox"
            }, {
                "name": "displayName",
                "groupName": "Activity",
                "title": "Display name",
                "type": "string",
                "default": "Sequence"
            }, {
                "name": "errorSettings",
                "groupName": "Error handling",
                "title": "Error settings",
                "type": "additional"
            }, {
                "name": "waitTimeout",
                "groupName": "Misc",
                "title": "Wait timeout",
                "type": "number"
            }, {
                "name": "attributesList",
                "groupName": "Misc",
                "title": "Attributes list",
                "type": "keys"
            }, {
                "name": "label",
                "groupName": "Input",
                "title": "Label name",
                "type": "combobox"
            }, {
                "name": "expression",
                "groupName": "Input",
                "title": "Expression",
                "type": "multiline",
                "default": "\"value\""
            }, {
                "name": "operatorType",
                "groupName": "Input",
                "title": "Operator type",
                "type": "enum",
                "values": [{
                    "value": "Equal",
                    "text": "Equal"
                }, {
                    "value": "NotEqual",
                    "text": "Not equal"
                }, {
                    "value": "Contains",
                    "text": "Contains"
                }, {
                    "value": "Smaller",
                    "text": "Smaller"
                }, {
                    "value": "Larger",
                    "text": "Larger"
                }, {
                    "value": "SmallerOrEqual",
                    "text": "Smaller or equal"
                }, {
                    "value": "LargerOrEqual",
                    "text": "Larger or equal"
                }, {
                    "value": "NotContains",
                    "text": "Not contains"
                }, {
                    "value": "NotCheck",
                    "text": "Do not check"
                }, {
                    "value": "RegExMatch",
                    "text": "RegEx match"
                }, {
                    "value": "RegExNoMatch",
                    "text": "RegEx no match"
                }],
                "default": "Equal"
            }],
            "ConditionsIf": [{
                "name": "isActivityDisabled",
                "groupName": "Activity",
                "title": "Is activity disabled",
                "type": "checkbox"
            }, {
                "name": "displayName",
                "groupName": "Activity",
                "title": "Display name",
                "type": "string",
                "default": "If (simple)"
            }, {
                "name": "errorSettings",
                "groupName": "Error handling",
                "title": "Error settings",
                "type": "additional"
            }, {
                "name": "leftOperand",
                "groupName": "Input",
                "title": "Left operand",
                "type": "string",
                "default": "Value 1"
            }, {
                "name": "rightOperand",
                "groupName": "Input",
                "title": "Right operand",
                "type": "string",
                "default": "Value 2"
            }, {
                "name": "operatorType",
                "groupName": "Input",
                "title": "Operator type",
                "type": "enum",
                "values": [{
                    "value": "Equal",
                    "text": "Equal"
                }, {
                    "value": "NotEqual",
                    "text": "Not equal"
                }, {
                    "value": "Contains",
                    "text": "Contains"
                }, {
                    "value": "Smaller",
                    "text": "Smaller"
                }, {
                    "value": "Larger",
                    "text": "Larger"
                }, {
                    "value": "SmallerOrEqual",
                    "text": "Smaller or equal"
                }, {
                    "value": "LargerOrEqual",
                    "text": "Larger or equal"
                }, {
                    "value": "NotContains",
                    "text": "Not contains"
                }, {
                    "value": "NotCheck",
                    "text": "Do not check"
                }, {
                    "value": "RegExMatch",
                    "text": "RegEx match"
                }, {
                    "value": "RegExNoMatch",
                    "text": "RegEx no match"
                }],
                "default": "Equal"
            }, {
                "name": "valueType",
                "groupName": "Input",
                "title": "Value type",
                "type": "enum",
                "values": [{
                    "value": "Boolean",
                    "text": "Boolean"
                }, {
                    "value": "Decimal",
                    "text": "Decimal"
                }, {
                    "value": "Double",
                    "text": "Double"
                }, {
                    "value": "DateTime",
                    "text": "Date time"
                }, {
                    "value": "Int16",
                    "text": "Int16"
                }, {
                    "value": "Int32",
                    "text": "Int32"
                }, {
                    "value": "Int64",
                    "text": "Int64"
                }, {
                    "value": "String",
                    "text": "String"
                }],
                "default": "String"
            }]
        }
}

const actionsSlice = createSlice({
    name: 'actions',
    initialState,
    reducers: {
        IncreaseIndex(state) {
            state.index++
        },
        Rendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
        },
        SetSelecting(state) {
            state.selecting = true
        },
        UnsetSelecting(state) {
            state.selecting = false
        },
        SetSelected(state, action) {
            state.selected = action.payload
        },
        OpenContextMenu(state, action) {
            state.contextMenu = action.payload
        },
        CloseContextMenu(state) {
            state.contextMenu = 0
        },
        CopyAction(state, action) {
            state.copying = action.payload
        },
        LoadProperties(state, action) {
            state.properties = action.payload
        }
    }
})
export default actionsSlice.reducer