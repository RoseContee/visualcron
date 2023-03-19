import { createSlice } from '@reduxjs/toolkit'

const controlSlice = createSlice({
    name: 'control',
    initialState: {
        index: 1
    },
    reducers: {
        IncreaseIndex(state) {
            state.index++
        },
        DecreaseIndex(state) {
            state.index--
        }
    }
})
export default controlSlice.reducer
