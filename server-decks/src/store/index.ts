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

export const forceRendering = () => {
    store.dispatch({
        type: 'settings/Rendering'
    })
}