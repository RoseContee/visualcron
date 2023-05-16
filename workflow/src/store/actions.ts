import { createSlice } from '@reduxjs/toolkit'
import { IPropertyTypes } from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    reset: boolean
    index: number
    rendering: number
    selectingAction: boolean
    selectedAction: string
    updatingProperty: {where: string, which: string} | null
    properties: IPropertyTypes | null
    contextMenu: number
    copying: number
}

const initialState: IState = {
    reset: false,
    index: 0,
    rendering: 0,
    selectingAction: false,
    selectedAction: '',
    updatingProperty: null,
    properties: null,
    contextMenu: 0,
    copying: 0
}

const actionsSlice = createSlice({
    name: 'actions',
    initialState,
    reducers: {
        Reset(state, action) {
            state.reset = !!action.payload
        },
        ResetIndex(state) {
            state.index = 0
        },
        IncreaseIndex(state) {
            state.index++
        },
        Rendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
        },
        SelectingAction(state, action) {
            state.selectingAction = action.payload
        },
        SetSelectedAction(state, action) {
            state.selectedAction = action.payload
        },
        UpdatingProperty(state, action) {
            state.updatingProperty = action.payload
        },
        LoadProperties(state, action) {
            state.properties = action.payload
        },
        OpenContextMenu(state, action) {
            state.contextMenu = action.payload
        },
        CloseContextMenu(state) {
            state.contextMenu = 0
        },
        CopyAction(state, action) {
            state.copying = action.payload
        }
    }
})
export default actionsSlice.reducer