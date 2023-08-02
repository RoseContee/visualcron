import React, { FC, ReactElement, useEffect, useState } from 'react';
import { Select } from '../../../../../form';
import Activity from './try-catch-activity';
import { useAppDispatch, useAppSelector } from '../../../../../../store';
import {
  INode,
  addNodeChild,
  getSelectedNodeId,
  getNode as findNode,
  setSelectedNodeId,
} from '../../../../../../store/workflowReducer';
import { openMenu, setPastingNode } from '../../../../../../store/actionReducer';
import { getNode } from '../../../../../../workflow/node-creator';
import { NodeType } from '../../../../../../workflow/node-type';
import { EXCEPTIONS, ICatchValue } from './try-catch-provider';

interface IProps {
  node: INode;
}

const TryCatchChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const selectedNodeId = useAppSelector(getSelectedNodeId);
  const exceptions = node.nodes
    .filter((item) => item?.index > 1)
    .reduce((arr, node) => arr.filter((item) => item !== (node.value as ICatchValue).exception), [...EXCEPTIONS]);
  const [activeCatch, setActiveCatch] = useState(0);
  const [addNew, setAddNew] = useState(false);

  useEffect(() => {
    const activeCatch = node.nodes.find((item) => findNode(item, selectedNodeId).id)?.index ?? -1;
    if (!activeCatch || activeCatch > 1) setActiveCatch(activeCatch);
  }, [selectedNodeId]);

  const onContextMenu = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(openMenu({ x: e.clientX, y: e.clientY }));
    const childNode = index === 1 ? node.nodes[index] : node.nodes[index].nodes[0];
    const childIndex = index === 1 ? index : 0;
    const parentNode = index === 1 ? node : node.nodes[index];
    dispatch(setPastingNode(!childNode ? { parentId: parentNode.id, index: childIndex } : null));
    dispatch(setSelectedNodeId(node.id));
  };

  const onAddNewCatch = (value: string) => {
    if (value && value !== 'Browse for Types...') {
      const catchNode = getNode(NodeType.ErrorHandlingTryCatchChild, {
        exception: value,
        name: 'exception',
      } as ICatchValue);
      catchNode.index = node.nodes.filter((item) => item?.index > 1).length + 2;
      dispatch(addNodeChild({ parentId: node.id, newNode: catchNode }));
      setActiveCatch(catchNode.index);
    }
    setAddNew(false);
  };

  return (
    <>
      <Activity
        node={node}
        parentNode={node}
        type="Try"
        active={activeCatch === 0}
        onActivate={() => setActiveCatch(0)}
      />
      <p className="fw-bold border-bottom m-0 mt-2">Catch</p>
      {node.nodes
        .filter((item) => item?.index > 1)
        .map((item, index) => (
          <Activity
            key={index}
            node={item}
            parentNode={node}
            type={(item.value as ICatchValue).exception}
            active={activeCatch === index + 2}
            onActivate={() => setActiveCatch(index + 2)}
            onContextMenu={(e) => onContextMenu(e, index + 2)}
          />
        ))}
      {addNew ? (
        <div className="d-flex align-items-center my-1">
          <label className="me-2">Exception</label>
          <Select className="w-50" autoFocus={true} options={exceptions} value={exceptions[0]} onBlur={onAddNewCatch} />
        </div>
      ) : (
        <div className="text-link" onClick={() => setAddNew(true)}>
          Add New Case
        </div>
      )}
      <hr className="mt-0 mb-2" />
      <Activity node={node} parentNode={node} type="Finally" active={true} onContextMenu={(e) => onContextMenu(e, 1)} />
    </>
  );
};

export default TryCatchChildren;
