import { createSlice } from '@reduxjs/toolkit'

const dragSlice = createSlice({
    name: 'drag',
    initialState: {
        source: null
    },
    reducers: {
        Start(state, action) {
            state.source = action.payload
        },
        End(state) {
            state.source = null
        }
    }
})
export default dragSlice.reducer
