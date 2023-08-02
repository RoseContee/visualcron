import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import settingsReducer from './settings-reducer';
import workspaceReducer from './workspace-reducer';
import cardsDataReducer from './cards-data-reducer';

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    workspace: workspaceReducer,
    cardsData: cardsDataReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const dispatch = store.dispatch;

export default store;
