import { createSlice } from '@reduxjs/toolkit'
import { ITheme } from '../lib/utils'

const MAX_LIMIT = 32767

interface IState {
    theme: ITheme,
    rendering: number
}

const initialState: IState = {
    theme: 'darkblue',
    rendering: 0
}

const Slice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        SetTheme(state, action) {
            state.theme = action.payload
        },
        Rendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
        }
    }
})
export default Slice.reducer