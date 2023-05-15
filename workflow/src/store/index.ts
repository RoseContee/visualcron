import { configureStore } from '@reduxjs/toolkit'
import settingsReducer from './settings'
import dragReducer from './drag'
import actionsReducer from './actions'

const store = configureStore({
    reducer: {
        settings: settingsReducer,
        drag: dragReducer,
        actions: actionsReducer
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

export const resetActionsFlow = (reset: boolean) => {
    store.dispatch({
        type: 'actions/Reset',
        payload: reset
    })
}

export const resetIndex = () => {
    store.dispatch({
        type: 'actions/ResetIndex'
    })
}

export const generateActionIndex = () => {
    store.dispatch({
        type: 'actions/IncreaseIndex'
    })
}

export const renderDialog = () => {
    store.dispatch({
        type: 'actions/Rendering'
    })
}

export const selectingAction = (selecting: boolean) => {
    store.dispatch({
        type: 'actions/SelectingAction',
        payload: selecting
    })
}

export const selectAction = (index: number) => {
    store.dispatch({
        type: 'actions/SetSelectedAction',
        payload: index
    })
}

export const updatingProperty = (updating: {where: string, which: string} | null) => {
    store.dispatch({
        type: 'actions/UpdatingProperty',
        payload: updating
    })
}

export const setCopyAction = (index: number) => {
    store.dispatch({
        type: 'actions/CopyAction',
        payload: index
    })
}

export const setContextMenu = (index: number) => {
    store.dispatch({
        type: 'actions/OpenContextMenu',
        payload: index
    })
}

export const clearContextMenu = () => {
    store.dispatch({
        type: 'actions/CloseContextMenu'
    })
}