import React, { FC, ReactElement } from 'react';
import { GetComponent } from './component-fabric';
import { LayoutMode } from '../../store/workspace-reducer';

interface IProps {
  layoutMode: LayoutMode;
}

const Workspace: FC<IProps> = ({ layoutMode }): ReactElement => {
  return <GetComponent layoutMode={layoutMode} />;
};

export default Workspace;
