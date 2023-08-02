import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const EmptyRecycleBin: FC<IProps> = (): ReactElement => {
  return <></>;
};

export default EmptyRecycleBin;
