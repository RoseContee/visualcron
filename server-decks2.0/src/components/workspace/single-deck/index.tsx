import React, { FC, ReactElement } from 'react';
import WorkspaceHeader from './workspace-header';
import WorkspaceBody from './workspace-body';
import WorkspaceFooter from './workspace-footer';

const SingleDeck: FC = (): ReactElement => {
  return (
    <div className="workspace single-deck">
      <WorkspaceHeader className="workspace-header" />
      <WorkspaceBody className="workspace-body" />
      <WorkspaceFooter className="workspace-footer" />
    </div>
  );
};

export default SingleDeck;
