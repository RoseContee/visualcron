import { configureStore } from '@reduxjs/toolkit'
import decksReducer from './decks'

const store = configureStore({
    reducer: {
        decks: decksReducer
    }
})
export default store