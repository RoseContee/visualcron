import { createSlice } from '@reduxjs/toolkit'
import {
    IPropertiesType, ISelectedParent, IFlowType
} from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    properties: IPropertiesType | null
    reset: boolean
    rendering: number
    selectingAction: boolean
    selectedAction: string
    openContextMenu: boolean
    selectedParent: ISelectedParent | null
    copyingAction: IFlowType | null
    pastingAction: boolean
}

const initialState: IState = {
    properties: null,
    reset: false,
    rendering: 0,
    selectingAction: false,
    selectedAction: '',
    openContextMenu: false,
    selectedParent: null,
    copyingAction: null,
    pastingAction: false
}

const actionsSlice = createSlice({
    name: 'actions',
    initialState,
    reducers: {
        LoadProperties(state, action) {
            state.properties = action.payload
        },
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
        OpenContextMenu(state, action) {
            state.openContextMenu = action.payload
        },
        SetSelectedParent(state, action) {
            state.selectedParent = action.payload
        },
        SetCopyingAction(state, action) {
            state.copyingAction = action.payload
        },
        SetPastingAction(state, action) {
            state.pastingAction = action.payload
        }
    }
})
export default actionsSlice.reducer