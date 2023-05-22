import { configureStore } from '@reduxjs/toolkit'
import settings from './settings'
import cards from './cards'

const store = configureStore({
    reducer: {
        settings: settings,
        cards: cards
    }
})
export default store