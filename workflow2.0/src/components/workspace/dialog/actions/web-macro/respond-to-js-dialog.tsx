import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const RespondToJSDialog: FC<IProps> = (): ReactElement => {
  return <div style={{ minWidth: 320 }}></div>;
};

export default RespondToJSDialog;
