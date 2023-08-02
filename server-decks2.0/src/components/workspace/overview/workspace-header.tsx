import React, { FC, ReactElement } from 'react';
import AddNewButton from '../components/add-new-button';
import SettingsButton from '../components/settings-button';
import AddConnectionsButton from '../components/add-connections-button';

interface IProps {
  className?: string;
}

const WorkspaceHeader: FC<IProps> = ({ className }): ReactElement => {
  return (
    <div className={className}>
      <AddNewButton />
      <div className="d-flex">
        <AddConnectionsButton className="me-1" />
        <SettingsButton />
      </div>
    </div>
  );
};

export default WorkspaceHeader;
