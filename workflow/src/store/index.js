import { configureStore } from '@reduxjs/toolkit'
import dragReducer from './drag'

export default configureStore({
    reducer: {
        drag: dragReducer
    }
})