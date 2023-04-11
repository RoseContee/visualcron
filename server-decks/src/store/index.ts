import { configureStore } from '@reduxjs/toolkit'
import settingsReducer from './settings'
import decksReducer from './decks'

const store = configureStore({
    reducer: {
        settings: settingsReducer,
        decks: decksReducer
    }
})
export default store