import React, { FC, ReactElement } from 'react';
import BlockArea from '../../../components/block-area';
import { String } from '../../../../../form';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode, updateNodeProperty } from '../../../../../../store/workflowReducer';
import { ICatchValue } from './try-catch-provider';
import IconVariables from '../../../../../../assets/icons/variables.png';

interface IProps {
  node: INode;
  parentNode: INode;
  type: string;
  active: boolean;
  onActivate?: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
}

const TryCatchActivity: FC<IProps> = ({ node, parentNode, type, active, onActivate, onContextMenu }): ReactElement => {
  const IsTryFinally = ['Try', 'Finally'].includes(type);
  const IsFinally = type === 'Finally';
  const dispatch = useAppDispatch();
  const { name } = node.value as ICatchValue;
  const activity = IsFinally ? node.nodes[1] : node.nodes[0];

  return (
    <div className={!active ? 'border-bottom' : ''} onContextMenu={(e) => onContextMenu && onContextMenu(e)}>
      <div
        className={'d-flex align-items-center justify-content-between' + (active ? ' my-1' : '')}
        onClick={() => onActivate && onActivate()}
        onContextMenu={(e) => {
          if (!IsTryFinally && !active) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <span className={IsTryFinally ? 'fw-bold' : ''} title={!IsTryFinally ? type : ''}>
          {type.split('.').pop()}
        </span>
        {active ? (
          <div>
            {!IsTryFinally && (
              <div className="input-group">
                <String
                  value={name}
                  onChange={(value: string) => {
                    dispatch(
                      updateNodeProperty({
                        nodeId: node.id,
                        propertyName: 'name',
                        propertyValue: value,
                      })
                    );
                  }}
                />
                <div className="input-group-text form-button ms-1">
                  <img src={IconVariables} className="icon" alt="Variables" />
                </div>
              </div>
            )}
          </div>
        ) : (
          <span className="text-link" title="Add an activity">
            Add an activity
          </span>
        )}
      </div>
      {active && (
        <BlockArea
          node={activity}
          ownerNode={parentNode}
          addNode={(newNode) => {
            newNode.index = IsFinally ? 1 : 0;
            dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
          }}
          moveNode={(newNode) => {
            newNode.index = IsFinally ? 1 : 0;
            dispatch(moveNode({ parentId: node.id, newNode: newNode }));
          }}
        />
      )}
    </div>
  );
};

export default TryCatchActivity;
