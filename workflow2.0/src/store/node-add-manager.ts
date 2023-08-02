import {
  BlockNodes,
  getNewAddNode,
  getNewSequenceChildNode,
  getNewSequenceNodeWithChildren,
} from './node-add-sequence-child';
import { NodeType } from '../workflow/node-type';
import { INode } from './workflowReducer';

export const getNewNodesAfterAdd = (parentNode: INode, newNode: INode, root: INode): INode[] => {
  return getNewAddedNodes(parentNode, getNewAddNode(newNode), root);
};

export const getNewAddedNodes = (parentNode: INode, newNode: INode, root: INode): INode[] => {
  const manager = adds.get(parentNode.type) ?? defaultAdd;
  return manager(parentNode, newNode, root);
};

const switchAdd = (parentNode: INode, newNode: INode): INode[] => {
  const newNodes = [...parentNode.nodes];
  newNodes[newNode.index] = newNode;
  return [newNodes[0], ...newNodes.filter((item) => item?.index > 0)].map((item, index) => {
    if (item) item.index = index;
    return item;
  });
};

const tryCatchAdd = (parentNode: INode, newNode: INode): INode[] => {
  const newNodes = [...parentNode.nodes];
  newNodes[newNode.index] = newNode;
  return [newNodes[0], newNodes[1], ...newNodes.filter((item) => item?.index > 1)].map((item, index) => {
    if (item) item.index = index;
    return item;
  });
};

const sequenceAdd = (parentNode: INode, newNode: INode, root: INode): INode[] => {
  const newChild = getNewSequenceChildNode(newNode, parentNode.id, root);
  return defaultArrayAdd(parentNode, newChild);
};

const defaultArrayAdd = (parentNode: INode, newNode: INode): INode[] => {
  return [
    ...parentNode.nodes.filter((item) => item?.index >= 0 && item.index < newNode.index),
    newNode,
    ...parentNode.nodes.filter((item) => item?.index >= 0 && item.index >= newNode.index),
  ].map((item, index) => {
    item.index = index;
    return item;
  });
};

const defaultAdd = (parentNode: INode, newNode: INode): INode[] => {
  if (!BlockNodes.includes(parentNode.type) || !parentNode.nodes[0]) {
    return [newNode];
  }
  return [getNewSequenceNodeWithChildren(newNode, parentNode.nodes[0])];
};

const adds: Map<NodeType, (parentNode: INode, newNode: INode, root: INode) => INode[]> = new Map<
  NodeType,
  (parentNode: INode, newNode: INode, root: INode) => INode[]
>([
  [NodeType.ConditionsSwitch, switchAdd],
  [NodeType.ErrorHandlingTryCatch, tryCatchAdd],
  [NodeType.LoopsFlow, defaultArrayAdd],
  [NodeType.OtherSequence, sequenceAdd],
]);
