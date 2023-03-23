import { configureStore } from '@reduxjs/toolkit'
import dragReducer from './drag'
import controlReducer from './control'

const store = configureStore({
    reducer: {
        drag: dragReducer,
        control: controlReducer
    }
})
export default store

export const dragStart = (source: string) => {
    store.dispatch({
        type: 'drag/Start',
        payload: source
    })
}

export const dragEnd = () => {
    store.dispatch({
        type: 'drag/End'
    })
}

export const forceRendering = () => {
    store.dispatch({
        type: 'control/Rendering'
    })
}

export const generateControlIndex = () => {
    store.dispatch({
        type: 'control/IncreaseIndex'
    })
}