import React, { FC, ReactElement, useEffect, useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesDown, faAnglesUp, faTimes } from '@fortawesome/free-solid-svg-icons';
import ContextMenu from './context-menu';
import DialogBody from './actions';
import IconFailure from '../../../assets/icons/failure.png';
import { useAppDispatch, useAppSelector } from '../../../store';
import { getPlayback } from '../../../store/settingsReducer';
import {
  DRAG_DATA,
  DragData,
  setDragSource,
  getMenuPos,
  openMenu,
  closeMenu,
  setPastingNode,
} from '../../../store/actionReducer';
import {
  INode,
  getWorkflowRoot,
  getSelectedNodeId,
  getNodeErrorById,
  updateNodeProperty,
  deleteNode,
  setSelectedNodeId,
} from '../../../store/workflowReducer';
import { ActionsBoxProvider } from '../../../providers/actions-box-provider';
import { getDefaultChildIndex } from './dialog-provider';

interface IProps {
  node: INode;
  isRoot?: true;
}

interface INodeValue {
  displayName: string;
}

const Dialog: FC<IProps> = ({ node, isRoot }): ReactElement => {
  if (!node?.id || !node?.type) return <></>;

  const dispatch = useAppDispatch();
  const playback = useAppSelector(getPlayback);
  const rootNode = useAppSelector(getWorkflowRoot);
  const selectedNodeId = useAppSelector(getSelectedNodeId);
  const nodeError = useAppSelector((state) => getNodeErrorById(state, node.id));
  const menuPos = useAppSelector(getMenuPos);
  const { displayName } = node.value as INodeValue;
  const active = node.id === selectedNodeId;
  const { icon, nodeTooltip } = ActionsBoxProvider.GetNodeMeta(node.type);
  const tooltip = nodeTooltip ? `Type: ${nodeTooltip}\nName: ${displayName}` : '';
  const dialogRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [editTitle, setEditTitle] = useState(false);

  useEffect(() => {
    if (playback) {
      setEditTitle(false);
      onMenuClose();
    }
  }, [playback]);

  useEffect(() => {
    if (active && playback) {
      dialogRef.current?.scrollIntoView();
    }
  }, [selectedNodeId]);

  const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.dataTransfer.setData(DRAG_DATA, DragData.Dialog);
    e.dataTransfer.effectAllowed = 'copy';
    dispatch(setDragSource(node.id));
  };

  const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.dataTransfer.clearData(DRAG_DATA);
    e.dataTransfer.effectAllowed = 'none';
    e.dataTransfer.dropEffect = 'none';
    dispatch(setDragSource(''));
  };

  const onDialogSelect = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    if (playback) return;
    dispatch(setSelectedNodeId(node.id));
  };

  const onMenuOpen = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    if (playback) {
      e.preventDefault();
      return;
    }
    const target = e.target as HTMLElement;
    if (target.nodeName !== 'INPUT' && target.nodeName !== 'LI') {
      e.preventDefault();
      dispatch(openMenu({ x: e.clientX, y: e.clientY }));
      const index = getDefaultChildIndex(node);
      dispatch(setPastingNode(index > -1 ? { parentId: node.id, index: index } : null));
    }
    dispatch(setSelectedNodeId(node.id));
  };

  const onMenuClose = () => {
    dispatch(closeMenu());
  };

  const onToggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const onDialogClose = () => {
    if (playback) return;
    dispatch(deleteNode(node.id));
    if (rootNode) {
      dispatch(setSelectedNodeId(rootNode.id));
    }
  };

  return (
    <>
      {menuPos && active && (
        <ContextMenu
          isRoot={isRoot}
          x={menuPos.x}
          y={menuPos.y}
          node={node}
          collapsed={collapsed}
          closeMenu={onMenuClose}
          onCollapse={onToggleCollapse}
          onDelete={onDialogClose}
        />
      )}
      <div
        className={'dialog' + (collapsed ? ' collapsed' : '') + (active ? ' active' : '')}
        ref={dialogRef}
        draggable={!isRoot && !playback}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={onDialogSelect}
        onContextMenu={onMenuOpen}
      >
        <div className="dialog-header">
          <div className="dialog-title" title={tooltip}>
            <div className="dialog-icon">
              <img src={icon} className="icon" alt="Dialog" />
            </div>
            {editTitle ? (
              <input
                type="text"
                className="form-control px-0"
                autoFocus={true}
                value={displayName}
                onChange={(e) => {
                  dispatch(
                    updateNodeProperty({
                      nodeId: node.id,
                      propertyName: 'displayName',
                      propertyValue: e.target.value,
                    })
                  );
                }}
                onBlur={() => setEditTitle(false)}
              />
            ) : (
              <span onClick={() => !playback && setEditTitle(true)}>{displayName}&nbsp;</span>
            )}
          </div>
          <div className="dialog-toolbox">
            {nodeError && (
              <span className="dialog-icon" title={nodeError}>
                <img src={IconFailure} className="icon" alt="Failure" />
              </span>
            )}
            {!isRoot && (
              <>
                <span className="dialog-button" title={collapsed ? 'Expand' : 'Collapse'} onClick={onToggleCollapse}>
                  <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                </span>
                <span className="dialog-button close" title="Delete" onClick={onDialogClose}>
                  <FontAwesomeIcon icon={faTimes} />
                </span>
              </>
            )}
          </div>
        </div>
        <div className="dialog-body">
          {!collapsed ? <DialogBody node={node} /> : <p className="text-center m-0">This is the collapsed view</p>}
        </div>
      </div>
    </>
  );
};

export default Dialog;
