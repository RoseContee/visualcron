import React, { FC, ReactElement, useEffect, useRef } from 'react';
import MenuItem from './item';
import IconCollapse from '../../../../assets/icons/context-menu/collapse.png';
import IconExpand from '../../../../assets/icons/context-menu/expand.png';
import IconCut from '../../../../assets/icons/context-menu/cut.png';
import IconCopy from '../../../../assets/icons/context-menu/copy.png';
import IconPaste from '../../../../assets/icons/context-menu/paste.png';
import IconDelete from '../../../../assets/icons/context-menu/delete.png';
import { useAppDispatch, useAppSelector } from '../../../../store';
import { getCopiedNode, getPastingNode, copyNode } from '../../../../store/actionReducer';
import { INode, moveNode, setSelectedNodeId } from '../../../../store/workflowReducer';
import { WorkflowNodeManager } from '../../../../workflow/workflow-node-manager';

interface IProps {
  isRoot?: true;
  x: number;
  y: number;
  node: INode;
  collapsed: boolean;
  closeMenu: () => void;
  onCollapse: () => void;
  onDelete: () => void;
}

const ContextMenu: FC<IProps> = ({ isRoot, x, y, collapsed, node, closeMenu, onCollapse, onDelete }): ReactElement => {
  const dispatch = useAppDispatch();
  const copiedNode = useAppSelector(getCopiedNode);
  const pastingNode = useAppSelector(getPastingNode);
  const thisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.addEventListener('mousedown', onClickOutsideMenu);
    return () => {
      document.removeEventListener('mousedown', onClickOutsideMenu);
    };
    // eslint-disable-next-line
  }, []);

  const onClickOutsideMenu = (e: MouseEvent) => {
    if (!thisRef.current?.contains(e.target as Node)) {
      closeMenu();
    }
  };

  const onToggleCollapse = () => {
    onCollapse();
    closeMenu();
  };

  const onCutClick = () => {
    onCopyClick();
    onDeleteClick();
  };

  const onCopyClick = () => {
    dispatch(copyNode(WorkflowNodeManager.copyNode(node)));
    closeMenu();
  };

  const onPasteClick = () => {
    if (copiedNode && pastingNode) {
      const newNode = WorkflowNodeManager.importNode(copiedNode);
      newNode.index = pastingNode.index;
      dispatch(moveNode({ parentId: pastingNode.parentId, newNode: newNode }));
      dispatch(setSelectedNodeId(newNode.id));
    }
    closeMenu();
  };

  const onDeleteClick = () => {
    onDelete();
    closeMenu();
  };

  const preventEvent = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };

  return (
    <div
      className="context-menu"
      style={{ left: x, top: y }}
      ref={thisRef}
      onClick={preventEvent}
      onContextMenu={preventEvent}
    >
      {!isRoot && (
        <>
          <MenuItem icon={IconCollapse} text="Collapse" disabled={collapsed} onClick={onToggleCollapse} />
          <MenuItem icon={IconExpand} text="Expand" disabled={!collapsed} onClick={onToggleCollapse} />
          <div className="menu-divider" />
        </>
      )}
      <MenuItem icon={IconCut} text="Cut" disabled={isRoot} onClick={onCutClick} />
      <MenuItem icon={IconCopy} text="Copy" onClick={onCopyClick} />
      <MenuItem icon={IconPaste} text="Paste" disabled={!copiedNode || !pastingNode} onClick={onPasteClick} />
      <MenuItem icon={IconDelete} text="Delete" disabled={isRoot} onClick={onDeleteClick} />
    </div>
  );
};

export default ContextMenu;
