import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';

export const DRAG_DATA = 'DragData';
export enum DragData {
  ActionsBox = 'ActionsBox',
  Dialog = 'Dialog',
}

interface IMenuPos {
  x: number;
  y: number;
}

interface IPastingNode {
  parentId: string;
  index: number;
}

interface IActionState {
  dragSource: string;
  menuPos: IMenuPos | null;
  copiedNode: string;
  pastingNode: IPastingNode | null;
}

const initialState: IActionState = {
  dragSource: '',
  menuPos: null,
  copiedNode: '',
  pastingNode: null,
};

const actionSlice = createSlice({
  name: 'action',
  initialState,
  reducers: {
    setDragSource(state, { payload }: PayloadAction<string>) {
      state.dragSource = payload;
    },
    openMenu(state, { payload }: PayloadAction<IMenuPos>) {
      state.menuPos = payload;
    },
    closeMenu(state) {
      state.menuPos = null;
    },
    copyNode(state, { payload }: PayloadAction<string>) {
      state.copiedNode = payload;
    },
    setPastingNode(state, { payload }: PayloadAction<IPastingNode | null>) {
      state.pastingNode = payload;
    },
  },
});

export const { setDragSource, openMenu, closeMenu, copyNode, setPastingNode } = actionSlice.actions;
export const getDragSource = (state: RootState) => state.action.dragSource;
export const getMenuPos = (state: RootState) => state.action.menuPos;
export const getCopiedNode = (state: RootState) => state.action.copiedNode;
export const getPastingNode = (state: RootState) => state.action.pastingNode;

export default actionSlice.reducer;
