import { createSlice } from '@reduxjs/toolkit'
import { IActionPropertyBox } from '../lib/actions'

const MAX_LIMIT = 32767

interface IState {
    index: number,
    rendering: number,
    selecting: boolean,
    selected: number,
    contextMenu: number,
    copying: number,
    propertyBox: IActionPropertyBox | null
}

const initialState: IState = {
        index: 0,
        rendering: 0,
        selecting: false,
        selected: 1,
        contextMenu: 0,
        copying: 0,
        propertyBox: null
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
        LoadPropertyBox(state, action) {
            state.propertyBox = action.payload
        }
    }
})
export default actionsSlice.reducer