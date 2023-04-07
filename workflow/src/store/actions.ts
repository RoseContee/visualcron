import { createSlice } from '@reduxjs/toolkit'

const MAX_LIMIT = 32767

const actionsSlice = createSlice({
    name: 'actions',
    initialState: {
        index: 0,
        rendering: 0,
        contextMenu: 0,
        copying: 0,
    },
    reducers: {
        IncreaseIndex(state) {
            state.index++
        },
        Rendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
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