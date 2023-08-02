import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const MouseMove: FC<IProps> = (): ReactElement => {
  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center">
        <span className="text-link">Click to select and element</span>
      </div>
    </div>
  );
};

export default MouseMove;
