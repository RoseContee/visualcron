import { createSlice } from '@reduxjs/toolkit'
import { ITheme } from '../lib/utils'

interface IState {
    theme: ITheme
    showActions: boolean
    showProperties: boolean
    playback: boolean
}

const initialState: IState = {
    theme: 'darkblue',
    showActions: true,
    showProperties: true,
    playback: false
}

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        SetTheme(state, action) {
            state.theme = action.payload
        },
        SetShowActions(state, action) {
            state.showActions = action.payload
        },
        SetShowProperties(state, action) {
            state.showProperties = action.payload
        },
        SetPlayback(state, action) {
            state.playback = action.payload
        }
    }
})
export default settingsSlice.reducer