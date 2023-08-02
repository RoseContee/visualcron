import React, { FC, ReactElement } from 'react';
import BlockArea from '../../../components/block-area';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const DoWhileChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const activity = node.nodes[0];

  return (
    <div className="pt-2">
      <p className="mb-0">Body:</p>
      <BlockArea
        node={activity}
        ownerNode={node}
        className="mb-2"
        placeholder="Drop Sequence Here"
        addNode={(newNode) => {
          dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
        }}
        moveNode={(newNode) => {
          dispatch(moveNode({ parentId: node.id, newNode: newNode }));
        }}
      />
    </div>
  );
};

export default DoWhileChildren;
