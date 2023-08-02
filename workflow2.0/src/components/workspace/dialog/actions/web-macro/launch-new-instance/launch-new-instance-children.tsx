import React, { FC, ReactElement } from 'react';
import Dialog from '../../..';
import DropActivity from '../../../components/drop-activity';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode } from '../../../../../../store/workflowReducer';

interface IProps {
  node: INode;
}

const LaunchNewInstanceChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const activity = node.nodes[0];

  return (
    <>
      <div className="text-center mb-1">New Instance</div>
      {activity ? (
        <div className="d-flex align-items-center justify-content-center">
          <Dialog node={activity} />
        </div>
      ) : (
        <DropActivity
          ownerNode={node}
          hover={false}
          label={true}
          placeholder="Drop Sequence Here"
          addNode={(newNode) => {
            dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
          }}
          moveNode={(newNode) => {
            dispatch(moveNode({ parentId: node.id, newNode: newNode }));
          }}
        />
      )}
    </>
  );
};

export default LaunchNewInstanceChildren;
