import { FC, ReactElement } from 'react';
import { GetTopChildComponent, GetComponent, GetChildComponent } from './component-fabric';
import { INode } from '../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const DialogBody: FC<IProps> = ({ node }): ReactElement => {
  return (
    <>
      <GetTopChildComponent node={node} />
      <GetComponent node={node} />
      <GetChildComponent node={node} />
    </>
  );
};

export default DialogBody;
