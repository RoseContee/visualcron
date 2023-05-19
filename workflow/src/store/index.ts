import { configureStore } from '@reduxjs/toolkit'
import settingsReducer from './settings'
import dragReducer from './drag'
import actionsReducer from './actions'
import {
    ISelectedParent, Base
} from '../lib/actions'

const store = configureStore({
    reducer: {
        settings: settingsReducer,
        drag: dragReducer,
        actions: actionsReducer
    }
})
export default store

export const showActions = (show: boolean) => {
    store.dispatch({
        type: 'settings/SetShowActions',
        payload: show
    })
}

export const showProperties = (show: boolean) => {
    store.dispatch({
        type: 'settings/SetShowProperties',
        payload: show
    })
}

export const setPlayback = (status: boolean) => {
    store.dispatch({
        type: 'settings/SetPlayback',
        payload: status
    })
}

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

export const selectAction = (guid: string) => {
    store.dispatch({
        type: 'actions/SetSelectedAction',
        payload: guid
    })
}

export const openContextMenu = (open: boolean) => {
    store.dispatch({
        type: 'actions/OpenContextMenu',
        payload: open
    })
}

export const selectParent = (parent: ISelectedParent | null) => {
    store.dispatch({
        type: 'actions/SetSelectedParent',
        payload: parent
    })
}

export const copyAction = (action: Base) => {
    store.dispatch({
        type: 'actions/SetCopyingAction',
        payload: action.ToJSON(true)
    })
}

export const pastingAction = (paste: boolean) => {
    store.dispatch({
        type: 'actions/SetPastingAction',
        payload: paste
    })
}