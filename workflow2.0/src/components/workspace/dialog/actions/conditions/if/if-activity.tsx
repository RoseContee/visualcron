import { FC, ReactElement } from 'react';
import BlockArea from '../../../components/block-area';
import { useAppDispatch } from '../../../../../../store';
import { INode, addNodeChild, moveNode } from '../../../../../../store/workflowReducer';

interface IProps {
  className: string;
  label: string;
  node: INode;
  parentNode: INode;
  onContextMenu?: (e: React.MouseEvent) => void;
}

const IfActivity: FC<IProps> = ({ className, label, node, parentNode, onContextMenu }): ReactElement => {
  const dispatch = useAppDispatch();
  const activity = node.nodes[0];

  return (
    <div className={className}>
      <p className="text-center m-0">{label}:</p>
      <BlockArea
        node={activity}
        ownerNode={parentNode}
        onContextMenu={(e) => onContextMenu && onContextMenu(e)}
        addNode={(newNode) => {
          dispatch(addNodeChild({ parentId: node.id, newNode: newNode }));
        }}
        moveNode={(newNode) => {
          dispatch(moveNode({ parentId: node.id, newNode: newNode }));
        }}
      />
    </div>
  );
};

export default IfActivity;
