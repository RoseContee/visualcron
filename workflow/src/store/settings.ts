import { createSlice } from '@reduxjs/toolkit'
import { ITheme } from '../lib/utils'

interface IState {
    theme: ITheme
}

const initialState: IState = {
    theme: 'darkblue'
}

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action) {
            state.theme = action.payload
        }
    }
})
export default settingsSlice.reducer