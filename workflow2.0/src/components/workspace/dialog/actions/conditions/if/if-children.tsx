import { FC, ReactElement } from 'react';
import Activity from './if-activity';
import { useAppDispatch } from '../../../../../../store';
import { INode, setSelectedNodeId } from '../../../../../../store/workflowReducer';
import { openMenu, setPastingNode } from '../../../../../../store/actionReducer';

interface IProps {
  node: INode;
}

const IfChildren: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const hasChild = node.nodes[0].nodes[0] || node.nodes[1].nodes[0];

  const onContextMenu = (e: React.MouseEvent, index: 0 | 1) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(openMenu({ x: e.clientX, y: e.clientY }));
    dispatch(setPastingNode({ parentId: node.nodes[index].id, index: 0 }));
    dispatch(setSelectedNodeId(node.id));
  };

  return (
    <div className="pb-2">
      <div className={hasChild ? 'd-flex' : 'row'}>
        <Activity
          className={hasChild ? 'me-2' : 'col'}
          label="Then"
          node={node.nodes[0]}
          parentNode={node}
          onContextMenu={(e) => onContextMenu(e, 0)}
        />
        <Activity
          className={hasChild ? '' : 'col'}
          label="Else"
          node={node.nodes[1]}
          parentNode={node}
          onContextMenu={(e) => onContextMenu(e, 1)}
        />
      </div>
    </div>
  );
};

export default IfChildren;
