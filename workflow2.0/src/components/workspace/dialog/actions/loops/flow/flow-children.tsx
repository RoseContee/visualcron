import React, { FC, ReactElement } from 'react';
import Dialog from '../../..';
import DropActivity from '../../../components/drop-activity';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const FlowChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();

  return (
    <>
      <DropActivity
        ownerNode={node}
        hover={true}
        label={node.nodes.length <= 0}
        addNode={(newNode) => {
          dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
        }}
        moveNode={(newNode) => {
          dispatch(moveNode({ parentId: node.id, newNode: newNode }));
        }}
      />
      {node.nodes.map((item: INode, index: number) => (
        <React.Fragment key={item.id}>
          <Dialog node={item} />
          <DropActivity
            ownerNode={node}
            hover={true}
            addNode={(newNode) => {
              newNode.index = index + 1;
              dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
            }}
            moveNode={(newNode) => {
              newNode.index = index + 1;
              dispatch(moveNode({ parentId: node.id, newNode: newNode }));
            }}
          />
        </React.Fragment>
      ))}
    </>
  );
};

export default FlowChildren;
