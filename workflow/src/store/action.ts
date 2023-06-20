import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '.'
import { ISelectedParent, IFlowType } from '../types'

interface IActionState {
    dragSource: string | null
    isActionSelecting: boolean
    selectedAction: string
    isMenuOpened: boolean
    selectedParent: ISelectedParent | null
    copyingAction: IFlowType | null
    isActionPasting: boolean
}

const initialState: IActionState = {
    dragSource: null,
    isActionSelecting: false,
    selectedAction: '',
    isMenuOpened: false,
    selectedParent: null,
    copyingAction: null,
    isActionPasting: false
}

const actionSlice = createSlice({
    name: 'action',
    initialState,
    reducers: {
        setDragSource(state, action: PayloadAction<string | null>) {
            state.dragSource = action.payload
        },
        setIsActionSelecting(state, action: PayloadAction<string>) {
            const guid = action.payload
            state.isActionSelecting = !!guid
            if (guid) {
                state.selectedAction = guid
            }
        },
        setSelectedAction(state, action: PayloadAction<string>) {
            state.selectedAction = action.payload
        },
        setIsMenuOpened(state, action: PayloadAction<boolean>) {
            const open = action.payload
            state.isMenuOpened = open
            if (!open) {
                state.selectedParent = null
            }
        },
        setSelectedParent(state, action: PayloadAction<ISelectedParent | null>) {
            state.selectedParent = action.payload
        },
        setCopyingAction(state, action: PayloadAction<IFlowType | null>) {
            state.copyingAction = action.payload
        },
        setIsActionPasting(state, action: PayloadAction<boolean>) {
            state.isActionPasting = action.payload
        }
    }
})

export const getDragSource = (state: RootState) => state.action.dragSource,
    getSelectedAction = (state: RootState) => state.action.selectedAction,
    getSelectedParent = (state: RootState) => state.action.selectedParent,
    getCopyingAction = (state: RootState) => state.action.copyingAction,
    getIsActionPasting = (state: RootState) => state.action.isActionPasting

export default actionSlice.reducer