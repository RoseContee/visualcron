import React, { FC, ReactElement, useEffect } from 'react';
import ActionsBox from './components/actions-box';
import Workspace from './components/workspace';
import PropertiesBox from './components/properties-box';
import { useAppDispatch, useAppSelector } from './store';
import { getTheme, getShowActionsBox, getShowPropertiesBox } from './store/settingsReducer';
import { getWorkflowRoot, setNodeErrors } from './store/workflowReducer';
import { ThemeProvider } from './providers/theme-provider';
import { getNodeErrors } from './providers/node-error-provider';

const App: FC = (): ReactElement => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(getTheme);
  const showActionsBox = useAppSelector(getShowActionsBox);
  const showPropertiesBox = useAppSelector(getShowPropertiesBox);
  const root = useAppSelector(getWorkflowRoot);

  useEffect(() => {
    ThemeProvider.ResetTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!root) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).clearAll();
    }
    dispatch(setNodeErrors(getNodeErrors(root)));
  }, [root]);

  return (
    <div className="main-container">
      {showActionsBox && <ActionsBox />}
      <Workspace />
      {showPropertiesBox && <PropertiesBox />}
    </div>
  );
};

export default App;
