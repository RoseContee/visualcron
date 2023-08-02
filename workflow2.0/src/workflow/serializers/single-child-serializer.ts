/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { WorkflowNodeManager } from '../workflow-node-manager';
import { getNode } from '../node-creator';
import { NodeType } from '../node-type';

export class SingleChildSerializer implements ISerializer {
  private readonly type: NodeType;
  private readonly childNames: string[];

  constructor(type: NodeType, childNames: string[]) {
    this.type = type;
    this.childNames = childNames;
  }

  createNode = (object: any): INode => {
    try {
      const node = getNode(this.type);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      this.childNames.forEach((prop, index) => {
        if (object.properties[prop]) {
          node.nodes[index] = WorkflowNodeManager.createNode(object.properties[prop], index);
        }
      });

      this.childNames.forEach((prop) => delete (node.value as any)[prop]);

      return node;
    } catch (ex) {
      console.log(`Can't createNode in SingleChildSerializer the object: ${object}`);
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
          ...this.childNames.reduce((obj, prop, index) => {
            return {
              ...obj,
              [prop]: WorkflowNodeManager.getSerializedObject(node.nodes[index]),
            };
          }, {}),
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in SingleChildSerializer the node: ${node}`);
      return null;
    }
  };
}
