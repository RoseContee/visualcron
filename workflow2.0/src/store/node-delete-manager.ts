import { NodeType } from '../workflow/node-type';
import { INode } from './workflowReducer';

export const getNewNodesAfterDelete = (parentNode: INode, deleteNodeId: string): INode[] => {
  const remover = removers.get(parentNode.type) ?? defaultDeleter;
  return remover(parentNode, deleteNodeId);
};

const switchDeleter = (parentNode: INode, deleteNodeId: string): INode[] => {
  const newNodes = [...parentNode.nodes];
  if (newNodes[0]?.id === deleteNodeId) delete newNodes[0];
  return [newNodes[0], ...newNodes.filter((item) => item?.index > 0 && item.id !== deleteNodeId)].map((item, index) => {
    if (item) item.index = index;
    return item;
  });
};

const tryCatchDeleter = (parentNode: INode, deleteNodeId: string): INode[] => {
  const newNodes = [...parentNode.nodes];
  if (newNodes[0]?.id === deleteNodeId) delete newNodes[0];
  if (newNodes[1]?.id === deleteNodeId) delete newNodes[1];
  return [newNodes[0], newNodes[1], ...newNodes.filter((item) => item?.index > 1 && item.id !== deleteNodeId)].map(
    (item, index) => {
      if (item) item.index = index;
      return item;
    }
  );
};

const defaultArrayDeleter = (parentNode: INode, deleteNodeId: string): INode[] => {
  return parentNode.nodes
    .filter((item) => item?.id && item.id !== deleteNodeId)
    .map((item, index) => {
      item.index = index;
      return item;
    });
};

const defaultDeleter = (parentNode: INode, deleteNodeId: string): INode[] => {
  return !parentNode.nodes[0]?.id || parentNode.nodes[0].id === deleteNodeId ? [] : [parentNode.nodes[0]];
};

const removers: Map<NodeType, (parentNode: INode, deleteNodeId: string) => INode[]> = new Map<
  NodeType,
  (parentNode: INode, deleteNodeId: string) => INode[]
>([
  [NodeType.ConditionsSwitch, switchDeleter],
  [NodeType.ErrorHandlingTryCatch, tryCatchDeleter],
  [NodeType.LoopsFlow, defaultArrayDeleter],
  [NodeType.OtherSequence, defaultArrayDeleter],
]);
