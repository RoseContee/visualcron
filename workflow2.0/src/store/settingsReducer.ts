import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';

export type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey';

interface ISettingsState {
  theme: ITheme;
  showActionsBox: boolean;
  showPropertiesBox: boolean;
  playback: boolean;
}

const initialState: ISettingsState = {
  theme: 'darkblue',
  showActionsBox: true,
  showPropertiesBox: true,
  playback: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme(state, { payload }: PayloadAction<ITheme>) {
      state.theme = payload;
    },
    setShowActionsBox(state, { payload }: PayloadAction<boolean>) {
      state.showActionsBox = payload;
    },
    setShowPropertiesBox(state, { payload }: PayloadAction<boolean>) {
      state.showPropertiesBox = payload;
    },
    setPlayback(state, { payload }: PayloadAction<boolean>) {
      state.playback = payload;
      state.showActionsBox = !payload;
    },
  },
});

export const getTheme = (state: RootState) => state.settings.theme,
  getShowActionsBox = (state: RootState) => state.settings.showActionsBox,
  getShowPropertiesBox = (state: RootState) => state.settings.showPropertiesBox,
  getPlayback = (state: RootState) => state.settings.playback;

export default settingsSlice.reducer;
