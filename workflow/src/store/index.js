import { configureStore } from '@reduxjs/toolkit'
import dragReducer from './drag'
import controlReducer from './control'

export default configureStore({
    reducer: {
        drag: dragReducer,
        control: controlReducer
    }
})