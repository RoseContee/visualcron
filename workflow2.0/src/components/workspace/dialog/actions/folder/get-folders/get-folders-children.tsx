import React, { FC, ReactElement } from 'react';
import BlockArea from '../../../components/block-area';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const GetFoldersChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const activity = node.nodes[0];

  return (
    <>
      <p className="mb-0">Body:</p>
      <BlockArea
        node={activity}
        ownerNode={node}
        placeholder="Drop Sequence Here"
        addNode={(newNode) => {
          dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
        }}
        moveNode={(newNode) => {
          dispatch(moveNode({ parentId: node.id, newNode: newNode }));
        }}
      />
    </>
  );
};

export default GetFoldersChildren;
