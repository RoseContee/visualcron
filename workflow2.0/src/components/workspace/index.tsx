import React, { FC, ReactElement } from 'react';
import Dialog from './dialog';
import { useAppSelector } from '../../store';
import { getWorkflowRoot } from '../../store/workflowReducer';

const Workspace: FC = (): ReactElement => {
  const root = useAppSelector(getWorkflowRoot);

  return (
    <div className="workspace">
      <div className="workspace-area">{root && <Dialog node={root} isRoot={true} />}</div>
    </div>
  );
};

export default Workspace;
