import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import settingsReducer from './settingsReducer';
import actionReducer from './actionReducer';
import workflowReducer from './workflowReducer';

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    action: actionReducer,
    workflow: workflowReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
