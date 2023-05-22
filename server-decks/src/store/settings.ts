import { createSlice } from '@reduxjs/toolkit'

const Slice = createSlice({
    name: 'settings',
    initialState: {
        theme: 'darkblue',
    },
    reducers: {
        setTheme(state, action) {
            state.theme = action.payload
        }
    }
})
export default Slice.reducer