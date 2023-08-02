import React, { CSSProperties, FC, ReactElement, useEffect, useState } from 'react';
import { v4 as guid } from 'uuid';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../../../../store';
import { DRAG_DATA, DragData, getDragSource } from '../../../../store/actionReducer';
import {
  INode,
  deleteNode,
  getNode as findNode,
  getNodeById,
  setSelectedNodeId,
} from '../../../../store/workflowReducer';
import { getNode } from '../../../../workflow/node-creator';
import { NodeType } from '../../../../workflow/node-type';

interface IProps {
  ownerNode: INode;
  childNode?: INode;
  className?: string;
  style?: CSSProperties;
  hover?: boolean;
  label?: boolean;
  placeholder?: string;
  bar?: boolean;
  hovered?: boolean;
  onActivate?: (active: boolean) => void;
  onDrop?: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
  addNode: (newNode: INode) => void;
  moveNode: (newNode: INode) => void;
}

const DropActivity: FC<IProps> = ({
  ownerNode,
  childNode,
  className,
  style,
  hover,
  label,
  placeholder,
  bar,
  hovered,
  onActivate,
  onDrop,
  onContextMenu,
  addNode,
  moveNode,
}): ReactElement => {
  const dispatch = useAppDispatch();
  const dragSource = useAppSelector(getDragSource);
  const dragNode = useAppSelector((state) => getNodeById(state, dragSource));
  const preventedDrag =
    !dragSource || (dragNode.id && (childNode?.id === dragNode.id || findNode(dragNode, ownerNode.id).id));
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (onActivate) onActivate(active);
  }, [active]);

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (preventedDrag) return;
    e.preventDefault();
    setActive(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setActive(false);
  };

  const onDragDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (preventedDrag) return;
    e.preventDefault();
    const dragData = e.dataTransfer.getData(DRAG_DATA);
    if (dragData === DragData.ActionsBox) {
      const newNode = getNode(dragSource as NodeType);
      addNode(newNode);
      dispatch(setSelectedNodeId(newNode.id));
    } else if (dragData === DragData.Dialog && dragNode.id) {
      const newId = guid();
      moveNode({ ...dragNode, id: newId, index: 0 });
      dispatch(deleteNode(dragNode.id));
      dispatch(setSelectedNodeId(newId));
    }
    setActive(false);
    if (onDrop) onDrop();
  };

  return (
    <div
      className={'drop-activity ' + (className || '') + (active || hovered ? ' active' : '')}
      style={style}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDragDrop}
      onContextMenu={(e) => onContextMenu && onContextMenu(e)}
    >
      {!bar && hover && (
        <div className="hover-area">
          <p className="m-0">
            <FontAwesomeIcon icon={faCaretDown} size="2x" />
          </p>
          <div className="bar-area" />
          <p className="m-0">
            <FontAwesomeIcon icon={faCaretDown} size="2x" />
          </p>
        </div>
      )}
      {!bar && label && <div className="text-holder">{placeholder || 'Drop activity here'}</div>}
      {bar && <div className="bar-area" />}
    </div>
  );
};

export default DropActivity;
