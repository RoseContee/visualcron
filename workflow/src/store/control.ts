import { createSlice } from '@reduxjs/toolkit'

const MAX_LIMIT = 32767

const controlSlice = createSlice({
    name: 'control',
    initialState: {
        index: 0,
        rendering: 0,
        contextMenu: 0,
        copying: 0,
        cutting: 0,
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
        CopyControl(state, action) {
            state.copying = action.payload
            state.cutting = 0
        },
        CutControl(state, action) {
            state.copying = 0
            state.cutting = action.payload
        },
        ClearCutControl(state) {
            state.cutting = 0
        }
    }
})
export default controlSlice.reducer