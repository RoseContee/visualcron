/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { WorkflowNodeManager } from '../workflow-node-manager';
import { getNode } from '../node-creator';
import { NodeType } from '../node-type';

export class IfSerializer implements ISerializer {
  createNode = (object: any): INode => {
    try {
      const node = getNode(NodeType.ConditionsIf);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      ['then', 'else'].forEach((prop, index) => {
        if (object.properties[prop]) {
          node.nodes[index].nodes[0] = WorkflowNodeManager.createNode(object.properties[prop]);
        }
      });

      delete (node.value as any)['then'];
      delete (node.value as any)['else'];

      return node;
    } catch (ex) {
      console.log(`Can't createNode in IfSerializer the object: ${object}`);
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
          then: WorkflowNodeManager.getSerializedObject(node.nodes[0].nodes[0]),
          else: WorkflowNodeManager.getSerializedObject(node.nodes[1].nodes[0]),
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in IfSerializer the node: ${node}`);
      return null;
    }
  };
}
