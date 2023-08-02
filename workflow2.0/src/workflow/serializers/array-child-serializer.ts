/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { IWorkflow, WorkflowNodeManager } from '../workflow-node-manager';
import { getNode } from '../node-creator';
import { NodeType } from '../node-type';

export class ArrayChildSerializer implements ISerializer {
  private readonly type: NodeType;
  private readonly childName: string;

  constructor(type: NodeType, childName: string) {
    this.type = type;
    this.childName = childName;
  }

  createNode = (object: any): INode => {
    try {
      const node = getNode(this.type);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      node.nodes = (object.properties[this.childName] as IWorkflow[])
        .map((item) => WorkflowNodeManager.createNode(item))
        .filter((item) => item.id)
        .map((item, index) => {
          item.index = index;
          return item;
        });

      delete (node.value as any)[this.childName];

      return node;
    } catch (ex) {
      console.log(`Can't createNode in ArrayChildSerializer the object: ${object}`);
      return {} as INode;
    }
  };

  getSerializedObject = (node: INode): unknown => {
    try {
      return {
        type: node.type,
        activityId: node.id,
        properties: {
          ...(node.value as object),
          [this.childName]: node.nodes
            .filter((item) => item?.id)
            .map((item) => WorkflowNodeManager.getSerializedObject(item)),
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in ArrayChildSerializer the node: ${node}`);
      return null;
    }
  };
}
