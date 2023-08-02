import React, { FC, ReactElement, useEffect, useState } from 'react';
import { ComboBox } from '../../../../../form';
import Activity from './switch-activity';
import { useAppDispatch, useAppSelector } from '../../../../../../store';
import {
  INode,
  getSelectedNodeId,
  getNode as findNode,
  addNodeChild,
  setSelectedNodeId,
} from '../../../../../../store/workflowReducer';
import { openMenu, setPastingNode } from '../../../../../../store/actionReducer';
import { getNode } from '../../../../../../workflow/node-creator';
import { NodeType } from '../../../../../../workflow/node-type';
import { CASES, getCaseValue, isExistCaseValue, ICaseValue } from './switch-provider';

interface IProps {
  node: INode;
}

const SwitchChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const selectedNodeId = useAppSelector(getSelectedNodeId);
  const [activeCase, setActiveCase] = useState(-1);
  const [addNew, setAddNew] = useState(false);
  const [focusAddNew, setFocusAddNew] = useState(false);

  useEffect(() => {
    const activeCase = node.nodes.find((item) => findNode(item, selectedNodeId).id)?.index ?? -1;
    if (activeCase >= 0) setActiveCase(activeCase);
  }, [selectedNodeId]);

  const onContextMenu = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(openMenu({ x: e.clientX, y: e.clientY }));
    const parentNode = node.nodes[index];
    dispatch(setPastingNode(!parentNode.nodes[0] ? { parentId: parentNode.id, index: 0 } : null));
    dispatch(setSelectedNodeId(node.id));
  };

  const onAddNewCase = (value: string) => {
    if (value) {
      const caseValue = getCaseValue(value);
      if (isExistCaseValue(node, caseValue)) {
        return setFocusAddNew(true);
      }
      const caseNode = getNode(NodeType.ConditionsSwitchChild, { value: caseValue } as ICaseValue);
      caseNode.index = node.nodes.filter((item) => item?.index > 0).length + 1;
      dispatch(addNodeChild({ parentId: node.id, newNode: caseNode }));
      setActiveCase(caseNode.index);
    }
    setAddNew(false);
  };

  return (
    <>
      <Activity
        node={node}
        parentNode={node}
        isDefault={true}
        active={activeCase === 0}
        onActivate={() => setActiveCase(0)}
      />
      {node.nodes
        .filter((item) => item?.index > 0)
        .map((item, index) => (
          <Activity
            key={index}
            node={item}
            parentNode={node}
            active={activeCase === index + 1}
            onActivate={() => setActiveCase(index + 1)}
            onContextMenu={(e) => onContextMenu(e, index + 1)}
          />
        ))}
      {addNew ? (
        <div className="d-flex align-items-center mt-1">
          <label className="me-1">Case value</label>
          <ComboBox
            className="w-50"
            autoFocus={true}
            forceFocus={focusAddNew}
            datalist={CASES}
            onForceFocused={() => setFocusAddNew(false)}
            onChange={onAddNewCase}
          />
        </div>
      ) : (
        <div className="text-link" onClick={() => setAddNew(true)}>
          Add New Case
        </div>
      )}
    </>
  );
};

export default SwitchChildren;
