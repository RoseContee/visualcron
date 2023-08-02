import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';
import { getNewNodesAfterAdd, getNewAddedNodes } from './node-add-manager';
import { getNewNodesAfterDelete } from './node-delete-manager';
import { NodeType } from '../workflow/node-type';

export interface INode {
  id: string;
  type: NodeType;
  index: number;
  value: unknown;
  nodes: INode[];
}

export interface INodeError {
  nodeId: string;
  error: string;
}

interface IAddNode {
  parentId: string;
  newNode: INode;
}

export interface IUpdateProperty {
  nodeId: string;
  propertyName: string;
  propertyValue: unknown;
}

interface IWorkflowState {
  root: INode | null;
  nodeErrors: INodeError[];
  selectedNodeId: string;
}

const initialState: IWorkflowState = {
  root: null,
  nodeErrors: [],
  selectedNodeId: '',
};

const workflowSlice = createSlice({
  name: 'workflow',
  initialState,
  reducers: {
    updateRootNode: (state, { payload: root }: PayloadAction<INode>) => {
      if (!root?.id) return;
      state.root = root;
    },
    addNodeChild: (state, { payload }: PayloadAction<IAddNode>) => {
      const { parentId, newNode } = payload;
      if (!state.root?.id) {
        state.root = newNode;
        return;
      }
      const parentNode = getNode(state.root, parentId);
      if (!parentNode?.id) {
        return;
      }
      parentNode.nodes = getNewNodesAfterAdd(parentNode, newNode, state.root);
    },
    moveNode: (state, { payload }: PayloadAction<IAddNode>) => {
      if (!state.root?.id) return;
      const { parentId, newNode } = payload;
      const parentNode = getNode(state.root, parentId);
      if (!parentNode?.id) {
        return;
      }
      parentNode.nodes = getNewAddedNodes(parentNode, newNode, state.root);
    },
    updateNodeProperty: (state, { payload }: PayloadAction<IUpdateProperty>) => {
      const { nodeId, propertyName, propertyValue } = payload;
      const updateNode = getNode(state.root, nodeId);
      if (!updateNode?.id) {
        return;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (updateNode.value as any)[propertyName] = propertyValue;
    },
    deleteNode: (state, { payload: nodeId }: PayloadAction<string>) => {
      if (!state.root?.id || state.root?.id === nodeId) {
        return;
      }
      const parentNode = getParentNode(state.root, nodeId);
      if (!parentNode?.id) {
        return;
      }
      parentNode.nodes = getNewNodesAfterDelete(parentNode, nodeId);
    },
    setNodeErrors: (state, { payload }: PayloadAction<INodeError[]>) => {
      state.nodeErrors = payload;
    },
    setSelectedNodeId: (state, { payload: nodeId }: PayloadAction<string>) => {
      state.selectedNodeId = getNode(state.root, nodeId).id ?? state.root?.id ?? '';
    },
  },
});

export const getNode = (node: INode | null, nodeId: string): INode => {
  if (!node?.id || !nodeId) {
    return {} as INode;
  }
  if (node.id === nodeId) {
    return node;
  }
  for (const item of node.nodes) {
    const foundNode = getNode(item, nodeId);
    if (foundNode?.id) {
      return foundNode;
    }
  }
  return {} as INode;
};

const getParentNode = (node: INode | null, nodeId: string): INode => {
  if (!node?.id || !nodeId) {
    return {} as INode;
  }
  if (node.nodes.find((item) => item?.id === nodeId)) {
    return node;
  }
  for (const item of node.nodes) {
    const foundNode = getParentNode(item, nodeId);
    if (foundNode?.id) {
      return foundNode;
    }
  }
  return {} as INode;
};

export const getParentWithType = (node: INode | null, nodeId: string, types: NodeType[]): INode => {
  if (!node?.id || !nodeId) {
    return {} as INode;
  }
  if (types.includes(node.type) && getNode(node, nodeId).id) {
    return node;
  }
  for (const item of node.nodes) {
    const foundNode = getParentWithType(item, nodeId, types);
    if (foundNode?.id) {
      return foundNode;
    }
  }
  return {} as INode;
};

export const { addNodeChild, moveNode, updateNodeProperty, deleteNode, setNodeErrors, setSelectedNodeId } =
  workflowSlice.actions;
export const getWorkflowRoot = (state: RootState) => state.workflow.root;
export const getSelectedNodeId = (state: RootState) => state.workflow.selectedNodeId;
export const getNodeById = createSelector([(state) => state.workflow.root, (state, nodeId) => nodeId], (root, nodeId) =>
  getNode(root, nodeId)
);
export const getNodeErrorById = createSelector(
  [(state) => state.workflow.nodeErrors, (state, nodeId) => nodeId],
  (errors, nodeId) => {
    return (errors as INodeError[]).filter((item) => item.nodeId === nodeId).reduce((err, item) => item.error, '');
  }
);

export default workflowSlice.reducer;
