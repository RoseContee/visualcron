import React, { FC, ReactElement } from 'react';
import Dialog from '../../..';
import DropActivity from '../../../components/drop-activity';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode, setSelectedNodeId } from '../../../../../../store/workflowReducer';
import { openMenu, setPastingNode } from '../../../../../../store/actionReducer';

interface IProps {
  node: INode;
}

const SequenceChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();

  const onContextMenu = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(openMenu({ x: e.clientX, y: e.clientY }));
    dispatch(setPastingNode({ parentId: node.id, index: index }));
    dispatch(setSelectedNodeId(node.id));
  };

  return (
    <>
      <DropActivity
        ownerNode={node}
        hover={true}
        label={node.nodes.length <= 0}
        onContextMenu={(e) => onContextMenu(e, 0)}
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
            onContextMenu={(e) => onContextMenu(e, index + 1)}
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

export default SequenceChildren;
