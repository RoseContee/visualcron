import { createSlice } from '@reduxjs/toolkit'
import { IPropertyTypes } from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    reset: boolean
    rendering: number
    selectingAction: boolean
    selectedAction: string
    properties: IPropertyTypes | null
    contextMenu: number
    playback: boolean
}

const initialState: IState = {
    reset: false,
    rendering: 0,
    selectingAction: false,
    selectedAction: '',
    properties: null,
    contextMenu: 0,
    playback: false
}

const actionsSlice = createSlice({
    name: 'actions',
    initialState,
    reducers: {
        Reset(state, action) {
            state.reset = !!action.payload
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
        LoadProperties(state, action) {
            state.properties = action.payload
        },
        OpenContextMenu(state, action) {
            state.contextMenu = action.payload
        },
        CloseContextMenu(state) {
            state.contextMenu = 0
        },
        SetPlayback(state, action) {
            state.playback = action.payload
        }
    }
})
export default actionsSlice.reducer