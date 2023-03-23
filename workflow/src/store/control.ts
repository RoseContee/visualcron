import { createSlice } from '@reduxjs/toolkit'

const MAX_LIMIT = 32767

const controlSlice = createSlice({
    name: 'control',
    initialState: {
        index: 0,
        rendering: 0
    },
    reducers: {
        IncreaseIndex(state) {
            state.index++
        },
        Rendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
        }
    }
})
export default controlSlice.reducer
