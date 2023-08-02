import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const SelectAllCells: FC<IProps> = (): ReactElement => {
  return <div style={{ minWidth: 200 }}></div>;
};

export default SelectAllCells;
