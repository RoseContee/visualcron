import React, { FC, ReactElement, useState } from 'react';
import BlockArea from '../../../components/block-area';
import { ComboBox } from '../../../../../form';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode, updateNodeProperty } from '../../../../../../store/workflowReducer';
import { CASES, getCaseValue, isExistCaseValue, getDisplayCaseValue, ICaseValue } from './switch-provider';

interface IProps {
  node: INode;
  parentNode: INode;
  isDefault?: true;
  active: boolean;
  onActivate: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
}

const SwitchCaseActivity: FC<IProps> = ({
  node,
  parentNode,
  isDefault,
  active,
  onActivate,
  onContextMenu,
}): ReactElement => {
  const dispatch = useAppDispatch();
  const displayCaseValue = getDisplayCaseValue((node.value as ICaseValue).value);
  const activity = node.nodes[0];
  const [focus, setFocus] = useState(false);

  const onValueChange = (value: string) => {
    const caseValue = getCaseValue(value);
    if (isExistCaseValue(parentNode, caseValue, node.id)) {
      return setFocus(true);
    }
    dispatch(
      updateNodeProperty({
        nodeId: node.id,
        propertyName: 'value',
        propertyValue: caseValue,
      })
    );
  };

  return (
    <div className={!active ? 'border-bottom' : ''} onContextMenu={(e) => onContextMenu && onContextMenu(e)}>
      <div
        className="d-flex align-items-center justify-content-between"
        onClick={() => onActivate && onActivate()}
        onContextMenu={(e) => {
          if (!isDefault && !active) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {isDefault ? (
          <p className="m-0">Default</p>
        ) : (
          <div className={'d-flex align-items-center' + (active ? ' my-1' : '')}>
            <span className="text-muted me-2">Case</span>
            {active ? (
              <ComboBox
                className="w-50"
                autoFocus={true}
                forceFocus={focus}
                datalist={CASES}
                value={displayCaseValue}
                onForceFocused={() => setFocus(false)}
                onChange={onValueChange}
              />
            ) : (
              <p className="m-0">{displayCaseValue}</p>
            )}
          </div>
        )}
        {!active && (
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
            dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
          }}
          moveNode={(newNode) => {
            dispatch(moveNode({ parentId: node.id, newNode: newNode }));
          }}
        />
      )}
    </div>
  );
};

export default SwitchCaseActivity;
