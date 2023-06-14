import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '.'
import { ISelectedParent, IFlowType } from '../types'

interface IActionState {
    dragSource: string | null
    selectingAction: boolean
    selectedAction: string
    openContextMenu: boolean
    selectedParent: ISelectedParent | null
    copyingAction: IFlowType | null
    pastingAction: boolean
}

const initialState: IActionState = {
    dragSource: null,
    selectingAction: false,
    selectedAction: '',
    openContextMenu: false,
    selectedParent: null,
    copyingAction: null,
    pastingAction: false
}

const actionSlice = createSlice({
    name: 'action',
    initialState,
    reducers: {
        setDragSource(state, action: PayloadAction<string | null>) {
            state.dragSource = action.payload
        },
        setSelectingAction(state, action: PayloadAction<boolean>) {
            state.selectingAction = action.payload
        },
        setSelectedAction(state, action: PayloadAction<string>) {
            state.selectedAction = action.payload
        },
        setOpenContextMenu(state, action: PayloadAction<boolean>) {
            state.openContextMenu = action.payload
        },
        setSelectedParent(state, action: PayloadAction<ISelectedParent | null>) {
            state.selectedParent = action.payload
        },
        setCopyingAction(state, action: PayloadAction<IFlowType | null>) {
            state.copyingAction = action.payload
        },
        setPastingAction(state, action: PayloadAction<boolean>) {
            state.pastingAction = action.payload
        }
    }
})

export const {
    setDragSource, setSelectingAction, setSelectedAction,
    setOpenContextMenu, setSelectedParent,
    setCopyingAction, setPastingAction
} = actionSlice.actions

export const getDragSource = (state: RootState) => state.action.dragSource,
    getSelectingAction = (state: RootState) => state.action.selectingAction,
    getSelectedAction = (state: RootState) => state.action.selectedAction,
    getOpenContextMenu = (state: RootState) => state.action.openContextMenu,
    getSelectedParent = (state: RootState) => state.action.selectedParent,
    getCopyingAction = (state: RootState) => state.action.copyingAction,
    getPastingAction = (state: RootState) => state.action.pastingAction

export default actionSlice.reducer