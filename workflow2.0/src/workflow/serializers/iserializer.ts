import { INode } from '../../store/workflowReducer';

export interface ISerializer {
  createNode: (object: unknown) => INode;
  getSerializedObject: (node: INode) => unknown;
}
