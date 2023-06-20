import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '.'
import { ITheme, IPropertiesType } from '../types'

const MAX_LIMIT = 32767

interface ISettingsState {
    theme: ITheme
    showActions: boolean
    showProperties: boolean
    playback: boolean
    properties: IPropertiesType | null
    resetRoot: number
    rendering: number
}

const initialState: ISettingsState = {
    theme: 'darkblue',
    showActions: true,
    showProperties: true,
    playback: false,
    properties: null,
    resetRoot: 0,
    rendering: 0
}

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action: PayloadAction<ITheme>) {
            state.theme = action.payload
        },
        setShowActions(state, action: PayloadAction<boolean>) {
            state.showActions = action.payload
        },
        setShowProperties(state, action: PayloadAction<boolean>) {
            state.showProperties = action.payload
        },
        setPlayback(state, action: PayloadAction<boolean>) {
            const playback = action.payload
            state.playback = playback
            state.showActions = !playback
            if (playback) {
                state.resetRoot = (state.resetRoot + 1) % MAX_LIMIT
            }
        },
        setProperties(state, action: PayloadAction<IPropertiesType>) {
            state.properties = action.payload
        },
        setResetRoot(state) {
            state.resetRoot = (state.resetRoot + 1) % MAX_LIMIT
        },
        setRendering(state) {
            state.rendering = (state.rendering + 1) % MAX_LIMIT
        }
    }
})

export const getTheme = (state: RootState) => state.settings.theme,
    getShowActions = (state: RootState) => state.settings.showActions,
    getShowProperties = (state: RootState) => state.settings.showProperties,
    getPlayback = (state: RootState) => state.settings.playback,
    getProperties = (state: RootState) => state.settings.properties,
    getResetRoot = (state: RootState) => state.settings.resetRoot,
    getRendering = (state: RootState) => state.settings.rendering

export default settingsSlice.reducer