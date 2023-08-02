import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const TryCatch: FC<IProps> = (): ReactElement => {
  return <div style={{ minWidth: 400 }}></div>;
};

export default TryCatch;
