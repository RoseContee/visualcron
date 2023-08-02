import React, { FC, ReactElement, useEffect } from 'react';
import Workspace from './components/workspace';
import { dispatch, useAppSelector } from './store';
import { getTheme } from './store/settings-reducer';
import { LayoutMode, getLayoutMode, addDeck } from './store/workspace-reducer';
import { ThemeProvider } from './providers/theme-provider';
import { WorkspaceManager } from './workspace/workspace-manager';
import { getDeck } from './workspace/workspace-creator';

const App: FC = (): ReactElement => {
  const theme = useAppSelector(getTheme);
  const layoutMode = useAppSelector(getLayoutMode);

  useEffect(() => {
    ThemeProvider.ResetTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!layoutMode) {
      WorkspaceManager.importWorkspace(JSON.stringify({ deckLayout: LayoutMode.SingleDeck }));
      dispatch(addDeck(getDeck({ name: 'localhost', version: '0.0.0' })));
    }
  }, [layoutMode]);

  return (
    <div className="main-container">
      <Workspace layoutMode={layoutMode as LayoutMode} />
    </div>
  );
};

export default App;
