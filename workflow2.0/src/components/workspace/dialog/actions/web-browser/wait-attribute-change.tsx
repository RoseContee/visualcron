import React, { FC, ReactElement } from 'react';
import { INode } from '../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const WaitAttributeChange: FC<IProps> = (): ReactElement => {
  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center">
        <span className="text-link">Click to open settings</span>
      </div>
    </div>
  );
};

export default WaitAttributeChange;
