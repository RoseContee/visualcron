import { createSlice } from '@reduxjs/toolkit'
import { IPropertyTypes } from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    reset: boolean
    index: number
    rendering: number
    selecting: boolean
    selected: number
    contextMenu: number
    copying: number
    updatingProperty: {where: string, which: string} | null
    properties: IPropertyTypes | null | any
}

const initialState: IState = {
    reset: false,
    index: 0,
    rendering: 0,
    selecting: false,
    selected: 0,
    contextMenu: 0,
    copying: 0,
    updatingProperty: null,
    properties: null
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
        setUpdatingProperty(state, action) {
            state.updatingProperty = action.payload
        },
        LoadProperties(state, action) {
            state.properties = action.payload
        }
    }
})
export default actionsSlice.reducer