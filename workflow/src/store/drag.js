import { createSlice } from '@reduxjs/toolkit'

const dragSlice = createSlice({
    name: 'drag',
    initialState: {
        dragging: false
    },
    reducers: {
        dragStart(state) {
            state.dragging = true
        },
        dragEnd(state) {
            state.dragging = false
        }
    }
})
export default dragSlice.reducer
