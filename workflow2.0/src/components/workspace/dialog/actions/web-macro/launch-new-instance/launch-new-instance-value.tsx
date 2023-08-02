import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const LaunchNewInstance: FC<IProps> = (): ReactElement => {
  return <div style={{ minWidth: 200 }}></div>;
};

export default LaunchNewInstance;
