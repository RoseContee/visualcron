import { createSlice } from '@reduxjs/toolkit'

interface IState {
    source: string | null
}

const initialState: IState = {
    source: null
}

const dragSlice = createSlice({
    name: 'drag',
    initialState,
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