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

export const renderDialog = () => {
    store.dispatch({
        type: 'control/Rendering'
    })
}

export const generateControlIndex = () => {
    store.dispatch({
        type: 'control/IncreaseIndex'
    })
}

export const setContextMenu = (index: number) => {
    store.dispatch({
        type: 'control/OpenContextMenu',
        payload: index
    })
}

export const clearContextMenu = () => {
    store.dispatch({
        type: 'control/CloseContextMenu'
    })
}

export const setCopyControl = (index: number) => {
    store.dispatch({
        type: 'control/CopyControl',
        payload: index
    })
}

export const setCutControl = (index: number) => {
    store.dispatch({
        type: 'control/CutControl',
        payload: index
    })
}

export const clearCutControl = () => {
    store.dispatch({
        type: 'control/ClearCutControl'
    })
}