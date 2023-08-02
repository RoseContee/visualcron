/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { IWorkflow, WorkflowNodeManager } from '../workflow-node-manager';
import { getNode } from '../node-creator';
import { NodeType } from '../node-type';
import { ICatchValue } from '../../components/workspace/dialog/actions/error-handlings/try-catch/try-catch-provider';

interface ITryCatch {
  exception: string;
  name: string;
  activity: unknown;
}

export class TryCatchSerializer implements ISerializer {
  createNode = (object: any): INode => {
    try {
      const node = getNode(NodeType.ErrorHandlingTryCatch);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      if (object.properties.try) {
        node.nodes[0] = WorkflowNodeManager.createNode(object.properties.try);
      }
      if (object.properties.finally) {
        node.nodes[1] = WorkflowNodeManager.createNode(object.properties.finally);
      }

      (object.properties.catches as ITryCatch[]).forEach((item, index) => {
        const catchNode = getNode(NodeType.ErrorHandlingTryCatchChild, {
          exception: item.exception,
          name: item.name,
        } as ICatchValue);
        catchNode.index = index + 2;
        catchNode.nodes[0] = WorkflowNodeManager.createNode(item.activity as IWorkflow);
        node.nodes[catchNode.index] = catchNode;
      });

      delete (node.value as any)['try'];
      delete (node.value as any)['finally'];
      delete (node.value as any)['catches'];

      return node;
    } catch (ex) {
      console.log(`Can't createNode in TryCatchSerializer the object: ${object}`);
      return {} as INode;
    }
  };

  getSerializedObject = (node: INode): unknown => {
    try {
      const catches = new Array<ITryCatch>();
      node.nodes.forEach((item, index) => {
        if (index > 1 && item?.id) {
          catches.push({
            ...(item.value as ICatchValue),
            activity: WorkflowNodeManager.getSerializedObject(item.nodes[0]),
          });
        }
      });
      return {
        type: node.type,
        activityId: node.id,
        properties: {
          ...(node.value as object),
          try: WorkflowNodeManager.getSerializedObject(node.nodes[0]),
          finally: WorkflowNodeManager.getSerializedObject(node.nodes[1]),
          catches: catches,
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in TryCatchSerializer the node: ${node}`);
      return null;
    }
  };
}
