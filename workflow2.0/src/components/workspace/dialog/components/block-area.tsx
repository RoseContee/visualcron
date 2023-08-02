import { FC, ReactElement, useState } from 'react';
import Dialog from '..';
import DropActivity from './drop-activity';
import { useAppSelector } from '../../../../store';
import { getDragSource } from '../../../../store/actionReducer';
import { INode, getNode as findNode, getNodeById } from '../../../../store/workflowReducer';

interface IProps {
  node?: INode;
  ownerNode: INode;
  className?: string;
  placeholder?: string;
  onContextMenu?: (e: React.MouseEvent) => void;
  addNode: (newNode: INode) => void;
  moveNode: (newNode: INode) => void;
}

const BlockArea: FC<IProps> = ({
  node,
  ownerNode,
  className,
  placeholder,
  onContextMenu,
  addNode,
  moveNode,
}): ReactElement => {
  const dragSource = useAppSelector(getDragSource);
  const dragNode = useAppSelector((state) => getNodeById(state, dragSource));
  const preventedDrag =
    !dragSource || (dragNode.id && (node?.id === dragNode.id || findNode(dragNode, ownerNode.id).id));
  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState(false);

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (preventedDrag) return;
    setHovered(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setHovered(false);
  };

  return (
    <div
      className={`block-area ${className || ''} ${active || hovered ? 'active' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      {node ? (
        <div className="d-flex justify-content-center">
          <div>
            <DropActivity
              ownerNode={ownerNode}
              childNode={node}
              className="py-1"
              hover={true}
              bar={true}
              hovered={hovered}
              onActivate={setActive}
              onDrop={() => setHovered(false)}
              addNode={addNode}
              moveNode={moveNode}
            />
            <Dialog node={node} />
            <DropActivity
              ownerNode={ownerNode}
              childNode={node}
              className="py-1"
              hover={true}
              bar={true}
              hovered={hovered}
              onActivate={setActive}
              onDrop={() => setHovered(false)}
              addNode={(newNode) => {
                newNode.index = 1;
                addNode(newNode);
              }}
              moveNode={(newNode) => {
                newNode.index = 1;
                moveNode(newNode);
              }}
            />
          </div>
        </div>
      ) : (
        <DropActivity
          ownerNode={ownerNode}
          className="d-flex align-items-center h-100 py-2"
          label={true}
          placeholder={placeholder}
          onActivate={setActive}
          onDrop={() => setHovered(false)}
          onContextMenu={(e) => onContextMenu && onContextMenu(e)}
          addNode={addNode}
          moveNode={moveNode}
        />
      )}
    </div>
  );
};

export default BlockArea;
