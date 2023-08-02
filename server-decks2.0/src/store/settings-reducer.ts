import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { RootState } from '.';

export type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey';

export interface IPos {
  x: number;
  y: number;
}

export interface ISize {
  w: number;
  h: number;
}

interface ISettingsState {
  theme: ITheme;
  defaultDeckPos: IPos;
  defaultDeckSize: ISize;
  zoom: number;
}

const initialState: ISettingsState = {
  theme: 'darkblue',
  defaultDeckPos: { x: 0, y: 0 },
  defaultDeckSize: { w: 400, h: 700 },
  zoom: 100,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme(state, { payload: theme }: PayloadAction<ITheme>) {
      state.theme = theme;
    },
    setDefaultDeckPos: (state, { payload: pos }: PayloadAction<IPos>) => {
      state.defaultDeckPos = pos;
    },
    setDefaultDeckSize: (state, { payload: size }: PayloadAction<ISize>) => {
      state.defaultDeckSize = size;
    },
    setZoom: (state, { payload: zoom }: PayloadAction<number>) => {
      state.zoom = zoom;
    },
  },
});

export const { setTheme, setDefaultDeckPos, setDefaultDeckSize, setZoom } = settingsSlice.actions;
export const getTheme = (state: RootState) => state.settings.theme;
export const getDefaultDeckPos = (state: RootState) => state.settings.defaultDeckPos;
export const getDefaultDeckSize = (state: RootState) => state.settings.defaultDeckSize;
export const getZoom = (state: RootState) => state.settings.zoom;

export default settingsSlice.reducer;
